import { LoginModel } from "./login.api-model";

const mockUser = {
  username: "admin",
  password: "test",
};

export const isValidLogin = (login: LoginModel): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        login.username === mockUser.username &&
          login.password === mockUser.password,
      );
    }, 500);
  });
};
