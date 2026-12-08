
function Address(props) {
    return (
        <div>
            <p>{props.street}</p>
            <p>{props.city}, {props.state}</p>
            <p>{props.zip}</p>
        </div>
    );
}

export default Address;