import React from "react";

const User = ({ name }) => {
	return <p>User: {name}</p>;
};

export default React.memo(User);
