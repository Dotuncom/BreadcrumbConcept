import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Breadcrumb = () => {
    const {pathname} = useLocation()

    const pathnames = pathname.split('/').filter((x)=>x)
    console.log(pathnames)
    let breadcrumbsPath = ''
    
  return (
    <div className='h-20 w-full bg-gray-700/50 flex items-center '>
        <Link to={'/'}>
        Home
        </Link>
        {
            pathnames.map((name, index)=>{
                breadcrumbsPath +=`/${name}`
                const isLast = index === pathnames.length -1
                  return (
                    <span key={name} className="flex items-center">
                        <span className="mx-2">/</span>
                        {isLast ? (
                            <span>{name}</span>
                        ) : (
                            <Link to={breadcrumbsPath} className="hover:underline">
                                {name}
                            </Link>
                        )}
                    </span>
                );
})
        }
            </div>
  )
}

export default Breadcrumb