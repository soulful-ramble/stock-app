<template>
	<view class="container">
		<ShowLoginState></ShowLoginState>
		<uni-notice-bar text="TODO 先把接口的类型搞过来，最好一键生成"></uni-notice-bar>
		<view>首页放概念聚合列表，如液冷服务器</view>
		<view style="width: 300rpx;">
			<uni-data-select :localdata="dayOptions" v-model="day" @change="handleSelect" :clear="false"></uni-data-select>
		</view>
		<uni-card title="热门概念1">
			1321
		</uni-card>
	</view>
</template>

<script lang="ts">
	import ShowLoginState from '@/components/ShowLoginState.vue'

	export default {
		data() {
			return {
				day: 5,
				dayOptions: [{
					value: 5,
					text: '5天热门概念'
				}, 
				{
					value: 6,
					text: '6天热门概念'
				}, 
				{
					value: 7,
					text: '7天热门概念'
				}]
			}
		},
		components: {
			ShowLoginState
		},
		methods: {
			async fetchHotConcepts() {
				return []
			},
			handleSelect(v: number) {
				console.log(v)
			}
		},
		onNavigationBarSearchInputClicked() {
			uni.navigateTo({
				url: "/pages/search/search"
			})
		},
		onNavigationBarButtonTap() {
			uni.navigateTo({
				url: "/pages/login/login"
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