const fs = require("fs");
const path = require("path");
const { withGradleProperties, withAppBuildGradle, withDangerousMod } = require("expo/config-plugins");

const KEYSTORE_NAME = "debtor-release-key.jks";
// Only strip x86_64 when building in CI or when BUILD_RELEASE_ONLY=true
const isReleaseOnly = process.env.CI === "true" || process.env.BUILD_RELEASE_ONLY === "true";

module.exports = function withCustomAndroidBuild(config) {
	// Skip this entire plugin when building on Expo EAS servers
  if (process.env.EAS_BUILD === 'true') {
    return config;
  }
	// 1. Automatically copy the keystore from project root into android/app/
	config = withDangerousMod(config, [
		"android",
		async (config) => {
			const srcPath = path.join(config.modRequest.projectRoot, KEYSTORE_NAME);
			const destPath = path.join(config.modRequest.platformProjectRoot, "app", KEYSTORE_NAME);

			if (fs.existsSync(srcPath)) {
				fs.copyFileSync(srcPath, destPath);
			} else {
				console.warn(`⚠️  Keystore not found at ${srcPath}. Release build will fall back to debug signing.`);
			}
			return config;
		},
	]);

	// 2. Optimize android/gradle.properties
	config = withGradleProperties(config, (config) => {
		const customProps = [
			{
				type: "property",
				key: "reactNativeArchitectures",
				value: isReleaseOnly ? "arm64-v8a" : "arm64-v8a,x86_64",
			},
			{ type: "property", key: "android.enableMinifyInReleaseBuilds", value: "true" },
			{ type: "property", key: "android.enableShrinkResourcesInReleaseBuilds", value: "true" },
			{ type: "property", key: "DEBTOR_UPLOAD_STORE_FILE", value: KEYSTORE_NAME },
			{ type: "property", key: "DEBTOR_UPLOAD_KEY_ALIAS", value: process.env.ANDROID_KEY_ALIAS || "debtor-key" },
			{ type: "property", key: "DEBTOR_UPLOAD_STORE_PASSWORD", value: process.env.ANDROID_KEYSTORE_PASSWORD || "" },
			{ type: "property", key: "DEBTOR_UPLOAD_KEY_PASSWORD", value: process.env.ANDROID_KEY_PASSWORD || "" },
		];

		for (const prop of customProps) {
			const existing = config.modResults.find((item) => item.type === "property" && item.key === prop.key);
			if (existing) {
				existing.value = prop.value;
			} else {
				config.modResults.push(prop);
			}
		}
		return config;
	});

	// 3. Inject Signing Config & ABI Splits into android/app/build.gradle
	config = withAppBuildGradle(config, (config) => {
		let buildGradle = config.modResults.contents;

		// Add release signing block
		if (!buildGradle.includes("DEBTOR_UPLOAD_STORE_FILE")) {
			const releaseSigning = `
        release {
            if (project.hasProperty('DEBTOR_UPLOAD_STORE_FILE') && DEBTOR_UPLOAD_STORE_PASSWORD) {
                storeFile file(DEBTOR_UPLOAD_STORE_FILE)
                storePassword DEBTOR_UPLOAD_STORE_PASSWORD
                keyAlias DEBTOR_UPLOAD_KEY_ALIAS
                keyPassword DEBTOR_UPLOAD_KEY_PASSWORD
            }
        }`;
			buildGradle = buildGradle.replace(/signingConfigs\s*\{/, `signingConfigs {${releaseSigning}`);
		}

		// Point release buildType to signingConfigs.release
		buildGradle = buildGradle.replace(
			/(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig\s+signingConfigs\.debug/,
			`$1signingConfig (project.hasProperty('DEBTOR_UPLOAD_STORE_PASSWORD') && DEBTOR_UPLOAD_STORE_PASSWORD ? signingConfigs.release : signingConfigs.debug)`,
		);

		// Only apply ABI splits for release-only builds so local debug installs on x86_64 emulators work smoothly
		if (isReleaseOnly && !buildGradle.includes("splits {")) {
			const splitsBlock = `
    splits {
        abi {
            reset()
            enable true
            universalApk false
            include "arm64-v8a"
        }
    }
`;
			buildGradle = buildGradle.replace(/android\s*\{/, `android {\n${splitsBlock}`);
		}

		config.modResults.contents = buildGradle;
		return config;
	});

	return config;
};
