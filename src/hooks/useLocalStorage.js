import { useState, useEffect } from 'react'


export default function useLocalStorage(key, initial) {
    const [state, setState] = useState(() => {
        try {
            const s = localStorage.getItem(key)
            return s ? JSON.parse(s) : initial
        } catch (e) {
            console.error(e)
            return initial
        }
    })


    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(state))
        } catch (e) {
            console.error(e)
        }
    }, [key, state])


    return [state, setState]
}