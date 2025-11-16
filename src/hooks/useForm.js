import { useState } from 'react'


export default function useForm(initial = {}, onSubmit) {
    const [values, setValues] = useState(initial)
    const [errors, setErrors] = useState({})


    function handleChange(e) {
        const { name, value, type, checked } = e.target
        setValues(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }


    function validate() {
        const errs = {}
        if (!values.title || values.title.trim().length < 3) errs.title = 'Title required (min 3 chars)'
        if (!values.dueDate) errs.dueDate = 'Due date required'
        // add more validations as needed


        setErrors(errs)
        return Object.keys(errs).length === 0
    }


    function submit(e) {
        e?.preventDefault()
        if (validate()) onSubmit(values)
    }


    function reset() {
        setValues(initial)
        setErrors({})
    }


    return { values, errors, handleChange, submit, reset, setValues }
}