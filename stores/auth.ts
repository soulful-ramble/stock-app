// stores/counter.js
import { defineStore } from 'pinia';
import { auth, getIdentity } from '../utils/server';

export const useAuthStore = defineStore('authStore', {
	state: () => {
		return { user: null };
	},
	actions: {
		async login(username: string, password: string) {
			await auth.signIn({
				username,
				password
			})
			const user = await getIdentity()
			console.log('用户', user)
			this.user = user;
		},
		async signout() {
			await auth.signOut();
			this.user = null;
		},
		init() {
			getIdentity().then((u) => {
				this.user = u;
			})
		}
	},
});

