import { ErrorMessage } from "./ErrorMessage";

export const AuthForm = ({ onChange, onSubmit, error }) => {
    return (
        <div>
            {error && <ErrorMessage message={error} />}
            <form>
                <label htmlFor="username">Username: </label>
                <input type="text" name="username" id="username" onChange={onChange} />
                <label htmlFor="password">Password: </label>
                <input type="password" name="password" id="password" onChange={onChange} />
            </form>
            <a className={"btn btn-primary"} onClick={onSubmit}>
                Continue
            </a>
        </div>
    )
}