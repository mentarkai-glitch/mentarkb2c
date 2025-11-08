import create from 'zustand';

type UserProfile = Record<string, unknown>;

type UserState = {
  id?: string;
  profile?: UserProfile;
  setProfile: (profile: UserProfile) => void;
};

export const useUser = create<UserState>((set) => ({
  id: undefined,
  profile: undefined,
  setProfile: (profile) => set({ profile }),
}));

export default useUser;
