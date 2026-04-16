import React from 'react'
import Postitems from './Postitems'
import { motion, AnimatePresence } from 'framer-motion'

const Postlist = ({ posts, title, remove }) => {

    if (!posts.length) {
        return (
            <div style={{ textAlign: 'center' }}>
                <h1>Посты не найдены</h1>
            </div>
        )
    }

    return (
        <div>
            <h1 style={{ textAlign: 'center' }}>{title}</h1>
            <AnimatePresence>
                {posts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ x: -350, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -150, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Postitems remove={remove} number={index + 1} post={post} />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}

export default Postlist;