// commitlint.config.cjs
// @ts-check
module.exports = require("@ruan-cat/commitlint-config").getUserConfig({
	skillScopes: true,
	config: {
		// 推荐不打印提交范围
		isPrintScopes: false,
	},
});
