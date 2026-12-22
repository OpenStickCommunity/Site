import { create } from 'zustand';
type State = {
	loading: boolean;
	releaseVersion: string;
};

type Actions = {
	getInfo: () => void;
};

const INITIAL_STATE: State = {
	releaseVersion: null,
	loading: false,
};

export const useGitHubInfo = create<State & Actions>()((set, get) => ({
	...INITIAL_STATE,
	getInfo: () => {
		// Hacky way to make sure we don't call this multiple times from different components
		if (get().loading || get().releaseVersion) return;
		set({ loading: true });
		fetch(
			`https://api.github.com/repos/OpenStickCommunity/GP2040-CE/releases/latest`
		)
			.then((res) => {
				if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
				return res.json();
			})
			.then(({ tag_name }) => set({ loading: false, releaseVersion: tag_name }))
			// Download links go to the releases page when there is no version
			.catch(() => set({ loading: false }));
	},
}));
