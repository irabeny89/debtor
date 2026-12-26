const sharp = require("sharp");
const fs = require("fs");

const outDir = "./assets/images";
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function removeWhiteBg(inputPath, tolerance = 25) {
	const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

	for (let i = 0; i < data.length; i += 4) {
		if (data[i] > 255 - tolerance && data[i + 1] > 255 - tolerance && data[i + 2] > 255 - tolerance) {
			data[i + 3] = 0;
		}
	}
	return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
		.png()
		.toBuffer();
}

// Converts all non-transparent pixels to pure white (#FFFFFF) while preserving alpha transparency
async function toWhiteSilhouette(inputSharp) {
	const { data, info } = await inputSharp.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

	for (let i = 0; i < data.length; i += 4) {
		if (data[i + 3] > 0) {
			data[i] = 255; // R
			data[i + 1] = 255; // G
			data[i + 2] = 255; // B
		}
	}
	return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png();
}

async function buildAssets() {
	const transparentBuffer = await removeWhiteBg("logo.png");
	const cleanMark = sharp(transparentBuffer).trim();

	// 1. Main iOS & Web Icon (1024x1024, optically centered)
	await cleanMark
		.clone()
		.resize(620, 620, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.extend({ top: 202, bottom: 202, left: 222, right: 182, background: "#FFFFFF" })
		.flatten({ background: "#FFFFFF" })
		.toFile(`${outDir}/icon.png`);

	// 2. Android Adaptive Foreground (1024x1024, shifted +18px right for optical centering)
	await cleanMark
		.clone()
		.resize(460, 460, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.extend({ top: 282, bottom: 282, left: 300, right: 264, background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.toFile(`${outDir}/fg-icon.png`);

	// 3. Android Monochrome Icon (1024x1024, optically centered)
	await cleanMark
		.clone()
		.resize(460, 460, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.extend({ top: 282, bottom: 282, left: 300, right: 264, background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.grayscale()
		.toFile(`${outDir}/mono-icon.png`);

	// 4. Splash Screen Icon (512x512)
	await cleanMark
		.clone()
		.resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.toFile(`${outDir}/splash-icon.png`);

	// 5. Android Notification Icon (96x96, pure white #FFFFFF silhouette on transparent bg)
	const resizedNotification = cleanMark
		.clone()
		.resize(76, 76, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.extend({ top: 10, bottom: 10, left: 10, right: 10, background: { r: 0, g: 0, b: 0, alpha: 0 } });

	const whiteSilhouette = await toWhiteSilhouette(resizedNotification);
	await whiteSilhouette.toFile(`${outDir}/notification-icon.png`);

	console.log("All icons (including notification-icon.png) generated in ./assets/images/");
}

buildAssets();
