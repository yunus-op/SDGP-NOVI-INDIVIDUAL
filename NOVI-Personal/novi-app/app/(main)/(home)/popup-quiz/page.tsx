import React from 'react'

const PopupQuiz = () => {
    return (
        <div className="flex size-full flex-col gap-10 text-white items-center justify-center h-screen">
            <h1 className="text-3xl font-bold">Pop-up Quiz</h1>
            <p className="text-xl text-center max-w-lg">
                The Pop-up Quiz feature is available inside a <strong>Live Meeting</strong>.
                <br /><br />
                Please start or join a meeting, and look for the <br />
                "New Pop-up Quiz" button in the bottom right corner.
            </p>
        </div>
    )
}

export default PopupQuiz
