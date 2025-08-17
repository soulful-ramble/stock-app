<template>
	<text @click="changeState">
		{{text}}
	</text>
</template>

<script setup>
	defineOptions({
		name: 'ShowLoginState'
	})

	import {
		computed,
		onMounted,
		reactive
	} from 'vue';
	import {
		useAuthStore
	} from '../stores/auth';

	const authStore = useAuthStore()
	authStore.init()

	const text = computed(() => {
		return authStore.user ? '登出' : "登入"
	})

	const changeState = async () => {
		if (authStore.user) {
			await authStore.signout()
		} else {
			uni.navigateTo({
				url: '/pages/login/login'
			})
		}
	}
</script>

<style>

</style>