import "./Form.css"
import React, { useRef, type FormEvent } from "react";
import type { FormProps } from "../Interfaces/interfaces"

const Form = ({title,subtitle,parghraph,inputs,submit,setData,onSubmitAction,setSubmit}:FormProps) => {
    const data = useRef<any>({})

    const sendData = (event: FormEvent) => {
        event.preventDefault()
        setData({ ...data.current })
        setSubmit?.(true)
        if (onSubmitAction) onSubmitAction()
    }

    const normalInputs = inputs.filter(i => i.type !== "file")
    const imageInput = inputs.find(i => i.type === "file")

    return (
        <form onSubmit={sendData}>
            {(title || subtitle || parghraph) && (
                <div className="form-header">
                    {title.match(/\.(jpeg|jpg|gif|png)$/) ? (
                        <img src={title} className="auth-logo" alt="logo" />
                    ) : (
                        <h1 className="auth-title">{title}</h1>
                    )}
                    {subtitle && <h2 className="auth-subtitle">{subtitle}</h2>}
                    {parghraph && <p className="auth-paragraph">{parghraph}</p>}
                </div>
            )}
            <div className="left-fields">
                {normalInputs.map((input, index) => (
                    <React.Fragment key={index}>
                        <label className="form-label">{input.label}</label>
                        <input
                            type={input.type}
                            name={input.name}
                            placeholder={input.placeholder}
                            onChange={event =>
                                data.current = {
                                    ...data.current,
                                    [input.name]: event.target.value
                                }
                            }
                            defaultValue={input.value}
                            required
                        />
                    </React.Fragment>
                ))}
            </div>
            {imageInput && (
                <div className="image-container">
                    <label className="form-label">{imageInput.label}</label>
                <div className="image-field">
                    <input
                        type="file"
                        name={imageInput.name}
                        onChange={event =>{
                            if (event.target.files && event.target.files[0]) {
                        data.current = {
                            ...data.current,
                            [imageInput.name]: event.target.files[0]
                                }
                            }}}
                            required={!imageInput.value}
                            />
                </div>
                </div>
            )}
            <input type="submit" value={submit} />
        </form>
    )
}

export default Form
