
import React, {
  FC,
  createContext,
  ReactNode,
  useState,
} from 'react';

import { localstorage } from '../helpers/localstorage';

interface UserData {
  isLoggedIn: boolean;
  userData: any;
  setIsLoggedIn: (value: boolean) => void;
  setUserData: (data: any) => void;
}

const UserDataContext = createContext<UserData>({
  isLoggedIn: false,
  userData: null,
  setIsLoggedIn: () => {},
  setUserData: () => {},
});

type Props = {
  children?: ReactNode;
};

const UserDataContextProvider: FC<Props> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => localstorage.read('@login') === true);
  const [userData, setUserData] = useState<any>(() => localstorage.read('@user') || null);

  return (
    <UserDataContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        userData,
        setUserData,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};

export {
  UserDataContextProvider,
  UserDataContext,
};
