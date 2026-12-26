# Changelog
All notable changes to this project will be documented in this file. See [conventional commits](https://www.conventionalcommits.org/) for commit guidelines.

- - -
## [v0.3.0](https://github.com/Irabeny89/debtor/compare/b4716f89cf6dad06ee174710849b25ee98f47f41..v0.3.0) - 2026-12-26
#### 🚀 Features
- add debtor profile picture upload - ([5331def](https://github.com/Irabeny89/debtor/commit/5331def31e072eb601b9611a37db2128bd5d7347)) - Irabeny
#### 🐛 Bug Fixes
- update assets script to generate notification icon instead of plain white square - ([b27772e](https://github.com/Irabeny89/debtor/commit/b27772eb9a74b8366ff96c523d4b5c7fd6684161)) - Irabeny
#### 👷 Continuous Integration
- replace npm with bun in workflow - ([b4716f8](https://github.com/Irabeny89/debtor/commit/b4716f89cf6dad06ee174710849b25ee98f47f41)) - Irabeny

- - -

## [v0.2.0](https://github.com/Irabeny89/debtor/compare/5652dcb64cee31341a9069e78cd2651a69f0899c..v0.2.0) - 2026-12-23
#### 🚀 Features
- implement suspension on debtor - ([d8be475](https://github.com/Irabeny89/debtor/commit/d8be4759ad157f5cbf700c577762c7618a0f88ef)) - Irabeny
#### 📝 Documentation
- update readme and package.json scripts and android build plugin - ([cc0367a](https://github.com/Irabeny89/debtor/commit/cc0367ad1db480bb62942f57636fc866fba49653)) - Irabeny
#### 📦 Build System
- add plugins to setup android builds, update scripts and github actions workflow - ([02625dc](https://github.com/Irabeny89/debtor/commit/02625dca9ac4c77c86c72dd810fa78b511092230)) - Irabeny
#### 👷 Continuous Integration
- add changelog generation to cocogitto pre-bump hook - ([fdf52ed](https://github.com/Irabeny89/debtor/commit/fdf52eda09f7dd9ae145543fb6b95d812fe8b50b)) - Irabeny
- add self sign to workflow actions - ([3a44ac2](https://github.com/Irabeny89/debtor/commit/3a44ac2cb039905917b4e2f2bfc12c4f80bf8a7b)) - Irabeny
- add github release workflow and update release to have v prefixed - ([5652dcb](https://github.com/Irabeny89/debtor/commit/5652dcb64cee31341a9069e78cd2651a69f0899c)) - Irabeny
#### ♻️ Code Refactoring
- move all db functions from context to db file - ([1ed0ddf](https://github.com/Irabeny89/debtor/commit/1ed0ddf8051ef820364d3dd307e7f0aef335f78f)) - Irabeny
#### 🎨 Style & Formatting
- reduce font of labels in home debtor and loan debtor stats card - ([b450d2a](https://github.com/Irabeny89/debtor/commit/b450d2a25b1dee8ebeb8864b2ef4cbd862eb67de)) - Irabeny

- - -

## [0.1.0](https://github.com/Irabeny89/debtor/compare/7a5f5d3d697143c369d2e9e15b689ac80dcc3208..0.1.0) - 2026-12-21
#### 🚀 Features
- allow only daily notification, use async for db repos and update settings ui - ([bd7a879](https://github.com/Irabeny89/debtor/commit/bd7a879071e47efc662734a18d5337aa1f3e0a7a)) - Irabeny
- implement notification trigger per loan - ([8c5a185](https://github.com/Irabeny89/debtor/commit/8c5a1854253c972f6644c7f5e406b21cae188e0c)) - Irabeny
- separate debtor selection list in loan form and add search - ([ab36f5d](https://github.com/Irabeny89/debtor/commit/ab36f5db15bc8bbf206e7c275e0a291b30af92be)) - Irabeny
- add loan settle function on press of settle loan - ([8d9f4f0](https://github.com/Irabeny89/debtor/commit/8d9f4f077e6b66df0f3fabc3419e31cff43ba6df)) - Irabeny
- dynamically display app version from package.json in footer component - ([4278a35](https://github.com/Irabeny89/debtor/commit/4278a35d9e5703ecf69759c12c032abcaec5ccdb)) - Irabeny
- implement saveFileToDevice helper for Android StorageAccessFramework support - ([703bdd7](https://github.com/Irabeny89/debtor/commit/703bdd73253dd605c2f8b54c3368ca1dfd3df990)) - Irabeny
- add download support for CSV and JSON import templates in settings - ([ee7e4d9](https://github.com/Irabeny89/debtor/commit/ee7e4d94c13143a1fb3b36b8c5614c6814e4aaca)) - Irabeny
- add Help & FAQs screen with search and category filtering support in settings - ([71e5455](https://github.com/Irabeny89/debtor/commit/71e5455e11697178c7726e1547142e721ff3cefb)) - Irabeny
- add new settings UI components for file management, support, and backups - ([b1432d9](https://github.com/Irabeny89/debtor/commit/b1432d947ffd01dc290225137b310dd0643ed32c)) - Irabeny
- replace cloud backup simulation with local filesystem storage and sharing using expo-file-system - ([7265d43](https://github.com/Irabeny89/debtor/commit/7265d439b176b063bf4583024cb9512fdafde3e8)) - Irabeny
- implement data import and export functionality for debtors and loans via CSV and JSON files - ([680c4b9](https://github.com/Irabeny89/debtor/commit/680c4b95f73b0e2588a09980d1d3629fd06f0991)) - Irabeny
- add database clear and seed functionality with corresponding UI controls and CLI scripts - ([0b44d6c](https://github.com/Irabeny89/debtor/commit/0b44d6c98339dd6584d2d525481fc82baaaf5056)) - Irabeny
- replace mock data with SQLite database implementation via new DatabaseContext and utility. - ([f40550c](https://github.com/Irabeny89/debtor/commit/f40550c447da88f40a8740a0016216e1124ab108)) - Irabeny
- display last updated timestamp on debtor and loan edit screens - ([2f08b99](https://github.com/Irabeny89/debtor/commit/2f08b9968f6c54defbe04a375fde2863fa77e8e9)) - Irabeny
- extract debtor form logic into a reusable component and update add/edit screens - ([f262800](https://github.com/Irabeny89/debtor/commit/f2628003b0c03532b2a8f2233561fac44445c5ad)) - Irabeny
- add debtor profile editing functionality with a new edit screen and navigation integration - ([6504ad2](https://github.com/Irabeny89/debtor/commit/6504ad2a03c08642fd5a7812b22c630a41d8e77c)) - Irabeny
- add delete debtor functionality with confirmation alert in detail view - ([6cf87a0](https://github.com/Irabeny89/debtor/commit/6cf87a068b354f9da06de5d20b7b90d425a28575)) - Irabeny
- implement loan management system with list, detail, and creation views using a nested router structure - ([655e0d8](https://github.com/Irabeny89/debtor/commit/655e0d8c19b52f6d7c438f847ded65e59d3dc472)) - Irabeny
- add debtor creation screen and link navigation from debtors and detail pages - ([08158cb](https://github.com/Irabeny89/debtor/commit/08158cbfb7dbc7a5931fd2859d22ab4f6514f12e)) - Irabeny
- implement debtor detail view and unify monetary value formatting logic across hooks and utils - ([23cb500](https://github.com/Irabeny89/debtor/commit/23cb5009dc225ddf68752b10acfcacef8dca78e8)) - Irabeny
- implement debtor details navigation and create reusable screen header component - ([6dcfd4b](https://github.com/Irabeny89/debtor/commit/6dcfd4bb1aaaa71bd2af5a594e86f5d16f5e2d66)) - Irabeny
- derive debtor statistics dynamically from mock data source - ([968ecd8](https://github.com/Irabeny89/debtor/commit/968ecd812ea56b81755d66ac82ba6153501c6f78)) - Irabeny
- implement pagination component and expand mock data for debtors and loans - ([21aeeb0](https://github.com/Irabeny89/debtor/commit/21aeeb0a4b63893ce091066159b45797bd0695ea)) - Irabeny
- redesign loan stats component with a modern card-based layout - ([eb5b605](https://github.com/Irabeny89/debtor/commit/eb5b605fb2d833bfb372161b3c72c7845e65813c)) - Irabeny
- redesign debtor stats component with updated layout and Ionicons - ([a9fe77a](https://github.com/Irabeny89/debtor/commit/a9fe77a42118cee857dab6877bea42bbbced3b14)) - Irabeny
- redesign debtor card with interactive press states and detailed metrics display - ([620f7e7](https://github.com/Irabeny89/debtor/commit/620f7e7ba46751b2d5bc7f372431721f73d49466)) - Irabeny
- add debtor tab screen - ([2086232](https://github.com/Irabeny89/debtor/commit/208623240cbae970f9ef49af51106ac219803fd8)) - Irabeny
- Add abstract images to stats components - ([521d042](https://github.com/Irabeny89/debtor/commit/521d042501dd8580e4ac491f5c3dec07dd70fd18)) - Irabeny
- Implement tab navigation and screens - ([e8c1d66](https://github.com/Irabeny89/debtor/commit/e8c1d66c1799e4486174654552197508e8d751f8)) - Irabeny
#### 🐛 Bug Fixes
- update add loan link in debtor details screen - ([ffa37bf](https://github.com/Irabeny89/debtor/commit/ffa37bf837017a80ca4ce52ae1f00588cb52a85d)) - Irabeny
#### 📝 Documentation
- add changelog generation to pre-commit hook - ([ac2485e](https://github.com/Irabeny89/debtor/commit/ac2485e134ffad85866636e9e515cb04a8270a06)) - Irabeny
#### 📦 Build System
- update scripts to build and bump versions - ([59c16b7](https://github.com/Irabeny89/debtor/commit/59c16b7db3b5bec3b62d641474422ccff1e6108d)) - Irabeny
- change logo and add script for assets generation - ([7844a80](https://github.com/Irabeny89/debtor/commit/7844a80b5886fdfe1d738bcf617c11d5990cf354)) - Irabeny
#### 👷 Continuous Integration
- setup configs for cicd - ([8eea867](https://github.com/Irabeny89/debtor/commit/8eea867df6650c73635dc01f8b8359b42a1e19b0)) - Irabeny
#### ♻️ Code Refactoring
- use dialog for loan settle button - ([63d8cc2](https://github.com/Irabeny89/debtor/commit/63d8cc23354e21588f42db4ba22086510f93466a)) - Irabeny
- remove backup route from settings layout and comment out unnecessary layout animation in help screen - ([0ab2ea9](https://github.com/Irabeny89/debtor/commit/0ab2ea96eb94d76cbae6382dc2b8ca709ad30461)) - Irabeny
- modularize loan detail screen components and update back navigation to support custom routes - ([8d5c328](https://github.com/Irabeny89/debtor/commit/8d5c328a3a43ac0184ca5fc31abe39e6de3ce3de)) - Irabeny
- update loan and debtor identifiers from string to number type across components and hooks - ([263fdea](https://github.com/Irabeny89/debtor/commit/263fdeaafc163256b793d5230b6d1d6128315e60)) - Irabeny
- modularize debtor detail view and update ID type to number - ([98b6dec](https://github.com/Irabeny89/debtor/commit/98b6decd16f1146abae490e7b1dc6426d92fd4c0)) - Irabeny
- migrate settings screen to a directory-based route and update dependencies - ([051a39f](https://github.com/Irabeny89/debtor/commit/051a39fec4c92d5354e1156dbb93aa470c7274fe)) - Irabeny
- extract loan form logic into a reusable component and implement edit screen - ([82b5f14](https://github.com/Irabeny89/debtor/commit/82b5f14ef620eb7534dfca116e3ebb47140795b4)) - Irabeny
- extract DebtorLoan component and simplify list rendering logic across debtor and loan screens - ([aec8a83](https://github.com/Irabeny89/debtor/commit/aec8a83a4ed8616ca016bdbfb4238e2ff9649876)) - Irabeny
- consolidate debtor input validation logic using useMemo hook - ([67fb1d8](https://github.com/Irabeny89/debtor/commit/67fb1d8088c5b78666a14fe113656af837122ab5)) - Irabeny
- extract add button styles into StyleSheet and reorder imports in debtor layout - ([e92dbe2](https://github.com/Irabeny89/debtor/commit/e92dbe29b62678e11d79d47158cf0f421903f20e)) - Irabeny
- replace SearchAndAdd component with standalone SearchInput and a floating action button - ([ce47937](https://github.com/Irabeny89/debtor/commit/ce479374673df8d59486f44d44beb628ae0513d2)) - Irabeny
- extract pagination logic into a reusable usePagination hook - ([a9a44ba](https://github.com/Irabeny89/debtor/commit/a9a44ba9fb50a10eda4b00b40d8e28925a825f91)) - Irabeny
- integrate search filtering into debtor list and maintain pagination reset logic - ([ab4bb55](https://github.com/Irabeny89/debtor/commit/ab4bb55c9b0c2a1c8b24bb39dbf05653c7114484)) - Irabeny
- update loan mock data - ([dfffe71](https://github.com/Irabeny89/debtor/commit/dfffe71478baaee00476c897277884b76b83e94a)) - Irabeny
- update tab layout and home screen - ([3c97c4f](https://github.com/Irabeny89/debtor/commit/3c97c4f65bff44c473e8d0bb9666ea4463a6ba05)) - Irabeny
#### 🔧 Maintenance
- remove typescript file to update versions in package.json and app.json - ([bf6a679](https://github.com/Irabeny89/debtor/commit/bf6a679037a296c8fe20793eec3d010931a8f888)) - Irabeny
- update packages - ([3d13837](https://github.com/Irabeny89/debtor/commit/3d138379299d2f33643eca3f0b8b29458b07fb9e)) - Irabeny
- upgrade expo dependencies, add expo-dev-client, fix build profile, and update UI text accessibility and status bar styling - ([026fd55](https://github.com/Irabeny89/debtor/commit/026fd558ae2c5a0f60ee3c4a8aa9c1edca9960e8)) - Irabeny
- configure EAS build, update UI font sizes, and adjust layout spacing - ([2a5e66b](https://github.com/Irabeny89/debtor/commit/2a5e66b0750c7bd76d6b605bf71d0174d879f5a8)) - Irabeny
- update Expo CLI dependencies and add help screen content - ([cf63a06](https://github.com/Irabeny89/debtor/commit/cf63a066b636f5ed2221d771fe56f3aa95c5788a)) - Irabeny
- Update app icons and splash screen - ([da8b10e](https://github.com/Irabeny89/debtor/commit/da8b10ef6ecf0c79171d04b9db712261960035e4)) - Irabeny
- add path aliases for project modules - ([274ef98](https://github.com/Irabeny89/debtor/commit/274ef98f948fe3b0b7f9f4550baa4ab1d77be4cf)) - Irabeny
- Remove unused example code - ([a12018e](https://github.com/Irabeny89/debtor/commit/a12018e1828d11c8f47b8e6279ad7922a640577d)) - Irabeny
- initial commit with idea folder - ([b854bb2](https://github.com/Irabeny89/debtor/commit/b854bb2b1b3d383def103a2282b591d597408969)) - Irabeny
- initial commit - ([7a5f5d3](https://github.com/Irabeny89/debtor/commit/7a5f5d3d697143c369d2e9e15b689ac80dcc3208)) - Irabeny
#### 🎨 Style & Formatting
- use formatDate utility to change date formatting - ([eaf03e8](https://github.com/Irabeny89/debtor/commit/eaf03e8968d2de177f7d51103d594fc0c46426a8)) - Irabeny
- increase bottom padding on settings screen for improved scroll space - ([fce4899](https://github.com/Irabeny89/debtor/commit/fce4899fa6f80d1fd16d22c653d01719ee4a639e)) - Irabeny
- redesign tab bar with floating style, active states, and consistent IonIcons iconography - ([7837e71](https://github.com/Irabeny89/debtor/commit/7837e71186ff1cc50d022df4e6f65bb20d41713c)) - Irabeny
- add bottom padding to home screen - ([cbc8fb2](https://github.com/Irabeny89/debtor/commit/cbc8fb283db1d8b3363a3fb328a4d0bda95b225a)) - Irabeny

- - -

Changelog generated by [cocogitto](https://github.com/cocogitto/cocogitto).