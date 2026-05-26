
export interface InputProp {
    name: string;
    type: string;
    placeholder: string;
    label?:string,
    value?:string
}
export interface FormProps {
    title:string
    subtitle:string
    parghraph:string
    inputs:Array<  InputProp>
    submit:string,
    setData:React.Dispatch<React.SetStateAction<any>>,
    onSubmitAction?: () => void,
    setSubmit?:React.Dispatch<React.SetStateAction<boolean>>
}
export interface logInData{
    email:string,
    password:string,
}
export interface logUpData{
    email:string,
    password:string,
    first_name:string,
    last_name:string,
    user_name:string,
    password_confirmation:string,
    profile_image:Blob | null
}
export interface item{
created_at:string,
id:number,
image_url:string,
name:string,
price:string,
updated_at:string,
}