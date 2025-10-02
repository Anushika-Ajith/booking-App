declare module "host/userTypes" {
  export interface User {
    id: number;
    name: string;
    email: string;
    role: "admin" | "user";
  }

  export interface UserState {
    currentUser: User | null;
    users: User[];
  }
}

declare module "host/userSlice" {
  import { User, UserState } from "host/userTypes";

  export const selectCurrentUser: (state: any) => User | null;
  export const selectUsers: (state: any) => User[];

  const reducer: (state: UserState | undefined, action: any) => UserState;
  export default reducer;
}

declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*.jpeg" {
  const content: string;
  export default content;
}

declare module "*.gif" {
  const content: string;
  export default content;
}

declare module "*.json" {
  const value: any;
  export default value;
}
