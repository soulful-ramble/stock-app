<template>
	<view>
		自选列表
	</view>
	<view>
		<uni-table empty-text="暂无更多数据">
			<uni-tr>
				<uni-th align="left">名称</uni-th>
				<uni-th align="left">最新</uni-th>
				<uni-th align="left">涨幅</uni-th>
			</uni-tr>
			<uni-tbody>
				<uni-tr>
					<uni-td>贵州茅台</uni-td>
					<uni-td>100.4</uni-td>
					<uni-td>0.1%</uni-td>
				</uni-tr>

			</uni-tbody>
		</uni-table>
	</view>
</template>

<script lang="ts">
	export default {
		data() {
			return {

			};
		}
	}
</script>

<style>

</style>