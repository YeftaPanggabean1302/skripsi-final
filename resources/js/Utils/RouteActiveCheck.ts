export const RouteActiveCheck = (pathname, activePaths, exceptionPaths = [], exceptionExact = false) => {
    var notException = true;
    exceptionPaths.forEach((path, key) => {
        if(exceptionExact){
            if(pathname == path){
                notException = false;
            }
        } else {
            if((pathname == path || pathname.startsWith(path))){
                notException = false;
            }
        }
    });

    return activePaths.some(path => {
        // Handle exact matches
        return (pathname === path || pathname.startsWith(path)) && notException;

    });
};
