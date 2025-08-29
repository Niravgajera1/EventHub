// custom styles for react-select
const reactSelectStyle = (hasError) => {
    console.log(hasError); // add a hasError console

    return {
        control: (base, state) => ({
            ...base,
            padding: "7px 8px",
            borderRadius: "8px",
            border: state.isFocused ? "1px solid black" : hasError === true ? "1px solid red" : "1px solid #bdbdbd",
            "&:hover": {
                border: state.isFocused ? "1px solid black" : "1px solid #bdbdbd",
            },
            boxShadow: state.isFocused ? "0 0 0 1px black" : "none",
        }),
        placeholder: base => ({ ...base, color: "rgba(0, 0, 0, 0.4)", marginLeft: "2px", fontFamily: `"Roboto", "Helvetica", "Arial", sans-serif`, fontWeight: 400, fontSize: "14px", }),
        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
        menuList: (base) => ({
            ...base,
            outlineColor: "black",
            zIndex: 9999,
        }),
        multiValue: (styles) => {
            return {
                ...styles,
                backgroundColor: "rgba(0, 0, 0, 0.1)",
            };
        },
        multiValueLabel: (styles) => ({
            ...styles,
            color: "#000",
        }),
        multiValueRemove: (styles) => ({
            ...styles,
            color: "red",
            ":hover": {
                backgroundColor: "red",
                color: "white",
            },
        }),
        option: (styles, { isFocused, isActive }) => ({
            ...styles,
            background: isFocused ? (isActive ? "black" : "#efefef") : "white",
            color: "black",
            ":hover": {
                background: isFocused ? (isActive ? "black" : "#efefef") : "white",
                color: "black",
            },
        }),
    };
};

export default reactSelectStyle;
