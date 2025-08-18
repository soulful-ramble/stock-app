<template>
	<view style="padding-left: 10rpx; padding-right: 10rpx;">
		<uni-forms ref="formRef" :modelValue="formData" labelPosition="top" :rules="rules">
			<uni-forms-item label="账号" required name="username">
				<uni-easyinput v-model="formData.username"></uni-easyinput>
			</uni-forms-item>
			<uni-forms-item label="密码" required name="password">
				<uni-easyinput v-model="formData.password" type="password"></uni-easyinput>
			</uni-forms-item>
		</uni-forms>
		<button class="button" @click="handleSubmit">提交</button>
	</view>
</template>

<script setup lang='ts'>
	import {
		reactive,
		ref
	} from 'vue';
	import {
		useAuthStore
	} from '../../stores/auth';

	const formData = reactive({
		username: 'test',
		password: '1234qwer$'
		// username: "liuyongliang",
		// password: "liuyongliang123$"
	})
	const formRef = ref(null);

	const authStore = useAuthStore();

	const rules = {
		username: {
			rules: [{
				required: true,
				errorMessage: "请输入账号"
			}],
		},
		password: {
			rules: [{
				required: true,
				errorMessage: "请输入密码"
			}],
		}
	}

	const handleSubmit = async () => {
		await formRef.value.validate();
		console.log('校验成功')
		await login()
	};
	const login = async () => {
		await authStore.login({
			username: formData.username,
			password: formData.password,
		})

		await uni.showToast({
			title: "登录成功",
			duration: 1000,
		})
		await uni.navigateBack()
	}
</script>

<style>

</style>