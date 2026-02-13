export function fakeUpdateRequest() {
    return new Promise<void>((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.3) reject(new Error("Random failure"))
            else resolve()
        }, 800)
    })
}
