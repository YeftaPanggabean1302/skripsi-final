import React from "react";

import { getLoggedInUser } from "../../../Utils/user";
import { TDataUser } from "../../User";

const useUser = () => {
    const [user, setUser] = React.useState<TDataUser>(null);

    React.useEffect(() => {
        const currentUser = getLoggedInUser();
        setUser(currentUser);
    }, []);

    return { user };
};

export default useUser;
