import cloudbase from "@cloudbase/js-sdk";
import adapter from '@cloudbase/adapter-uni-app'

// cloudbase uni 需要适配器
// https://github.com/TencentCloudBase/awesome-cloudbase-examples/blob/master/universal/cloudbase-uniapp-template/src/utils/cloudbase.ts
cloudbase.useAdapters(adapter, {
	uni
})

export const app = cloudbase.init({
	env: "stock-4gjr4x3z67a7ffba", // 替换为你的云开发环境 ID
	clientId: "stock-4gjr4x3z67a7ffba", // 替换为你的云开发环境 ID
});
export const auth = app.auth({
	persistence: "local",
});

export const getIdentity = async () => {
	const user = await auth.getCurrentUser();
	return user;
};