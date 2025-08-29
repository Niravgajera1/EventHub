// Path: react-web/src/hooks/useBeforeUnloadEvent.js
// Pass the event and unsavedChanges state to the useBeforeUnloadEvent hook

import { useEffect } from "react";

// Return the confirmation message if there are unsaved changes
const handleBeforeUnload = (e, unsavedChanges) => {
    if (unsavedChanges) {
        const confirmationMessage = 'You have unsaved changes. Are you sure you want to leave?';
        e.returnValue = confirmationMessage; // Standard for most browsers
        return confirmationMessage; // For some older browsers
    }
    return undefined;
};

export const useBeforeUnloadEvent = (unsavedChanges) => {
    useEffect(() => {
        const handleBeforeUnloadWrapper = (e) => handleBeforeUnload(e, unsavedChanges);

        window.addEventListener('beforeunload', handleBeforeUnloadWrapper);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnloadWrapper);
        };
    }, [unsavedChanges]);
};


export default useBeforeUnloadEvent;