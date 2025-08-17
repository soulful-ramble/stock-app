<template>
	<view class="container">
		<ShowLoginState></ShowLoginState>
		<view class="intro">本项目已包含uni ui组件，无需import和注册，可直接使用。在代码区键入字母u，即可通过代码助手列出所有可用组件。光标置于组件名称处按F1，即可查看组件文档。</view>
		<text class="intro">详见：</text>
		<uni-link :href="href" :text="href"></uni-link>
		<uni-calendar></uni-calendar>
	</view>
</template>

<script>
	import ShowLoginState from '@/components/ShowLoginState.vue'
	
	export default {
		data() {
			return {
				href: 'https://uniapp.dcloud.io/component/README?id=uniui'
			}
		},
		components: {
			ShowLoginState
		},
		methods: {

		},
		onNavigationBarSearchInputClicked() {
			uni.navigateTo({
				url: "/pages/search/search"
			})
		},
		onNavigationBarButtonTap() {
			uni.navigateTo({
				url:"/pages/login/login"
			})
		}
	}
</script>

<style>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}
</style>
