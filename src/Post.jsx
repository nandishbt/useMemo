import React from 'react'

const Post = React.memo(({obj}) => {

    console.log("Post renders");
    
  return (
    <div>Post: {obj.name}</div>
  )
})

export default Post