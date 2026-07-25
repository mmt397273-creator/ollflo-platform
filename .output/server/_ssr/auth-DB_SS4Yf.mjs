import { t as supabase } from "./supabase-D5IcfJA8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-DB_SS4Yf.js
async function signUp(email, password) {
	return await supabase.auth.signUp({
		email,
		password
	});
}
async function signIn(email, password) {
	return await supabase.auth.signInWithPassword({
		email,
		password
	});
}
async function signOut() {
	return await supabase.auth.signOut();
}
async function getUser() {
	const { data: { session } } = await supabase.auth.getSession();
	return session?.user ?? null;
}
//#endregion
export { signUp as i, signIn as n, signOut as r, getUser as t };
