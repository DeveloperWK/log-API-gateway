import { Request, Response } from "express";


export const ingestProxy = async (req: Request, res: Response) => {
    const api = req.headers["x-api-key"]
    const response = await fetch("http://127.0.0.1:5000/ingest", {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "x-api-key": api as string,
        },
        body: JSON.stringify(req.body)
    })
    res.status(response.status).send(await response.text())
}