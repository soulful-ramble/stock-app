<template>
	<view>
	</view>
	<view>
	</view>
</template>

<script lang="ts">
	import { tcb } from '../../utils/server';
	import { FunctionSmartStockPickingResponse } from "@soulful-ramble/utils"

	export default {
		data() {
			return {
				searchText: '',
			};
		},

		async onNavigationBarButtonTap(e) {
			console.log(e)

			await uni.showToast({
				title: "正在搜索",
				icon: "loading",
				duration: 10 * 1000
			})


			const res = await tcb.callFunction({
				name: 'smartStockPicking',
				data: {
					searchstring: "近三十日有振幅大于等于20个点 涨幅小于3个点 成交量创近五日地量 港股通标的",
					searchtype: "HK_stock"
				}
			})

			const result : FunctionSmartStockPickingResponse = res.result;
			console.log('result', result)

			uni.hideToast()

		},

		onNavigationBarSearchInputChanged(e) {
			let text = e.text ?? '';
			text = text.trim();

			if (text) {
				this.searchText;
			}
		},
	}
</script>

<style>

</style>