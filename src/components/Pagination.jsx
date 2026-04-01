import React from "react";
import { ChevronLeft } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

const Pagination = () => {

    return (
        <div className="pagination">
            <button
                onClick={() => {
                    if (index > 1) {
                        setIndex(index - 1);
                        setProducts([]);
                    }
                }}
                className="previous-btn"
            >
                <ChevronLeft />
            </button>
            <h1 className="page-index">Page {index}</h1>
            <button
                onClick={() => {
                    setIndex(index + 1);
                    setProducts([]);
                }}
                className="next-btn"
            >
                <ChevronRight />
            </button>
        </div>
    )
}

export default Pagination