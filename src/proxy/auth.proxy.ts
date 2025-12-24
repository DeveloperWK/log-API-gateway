import { Request, Response } from "express";


export const createApiKeyProxy = async (req: Request, res: Response) => {
    const { userid } = req.body;

    const response = await fetch(`${process.env.AUTH_URI}/create-key`, {

        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify({ userid })
    })
    res.status(response.status).send(await response.text())
}

export const loginProxy = async (req: Request, res: Response) => {
    const { email, password, } = req.body;
    const response = await fetch(`${process.env.AUTH_URI}/login`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,

        })
    })
    res.status(response.status).send(await response.text())
}

export const registerProxy = async (req: Request, res: Response) => {
    const { email,
        phone,
        full_name,
        username,
        avatar_url,
        password,
        organization_id, } = req.body;
    const response = await fetch(`${process.env.AUTH_URI}/register`, {

        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify({
            email,
            phone,
            full_name,
            username,
            avatar_url,
            password,
            organization_id,
        })
    })
    res.status(response.status).send(await response.text())
}

