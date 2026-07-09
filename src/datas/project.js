const react = "./assets/tools/react.png";
const nextjs = "./assets/tools/nextjs.png";
const express = "./assets/tools/expressjs.jpg";
const supabase = "./assets/tools/supabase.jpeg";
const chakra = "./assets/tools/chakra.jpeg";
const tailwind = "./assets/tools/tailwind.png";
const mongoose = "./assets/tools/mongoose.jpeg";
const prisma = "./assets/tools/prisma.png";
const css = "./assets/tools/css.jpeg";
const js = "./assets/tools/js.png";
const html = "./assets/tools/html.jpeg";
const ts = "./assets/tools/ts.jpeg";
const projects = [
    {
        id: 1,
        title: "School Management System(In Active Development)",
        image: "./assets/projects/student.png",
        desc: `A modern, full-stack School Management System designed to streamline academic 
                administration for primary and secondary schools. The platform provides role-based 
                dashboards for administrators, teachers, students, parents, and bursars, enabling 
                each user to access the tools and information relevant to their responsibilities.
                `,
        link: "https://github.com/Ayomi-Dev/School-Management-system",
        tools: [
            {name: "ReactJs", logo: react},
            {name: "NextJs", logo: nextjs},
            {name: "TypeScript", logo: ts},
            {name: "MongoDB", logo: mongoose},
            {name: "Prisma", logo: prisma},
            {name: "TailwindCSS", logo: tailwind} 
        ]
    },
    {
        id: 2,
        title: "Reward System",
        image: "./assets/projects/flowva.png",
        desc: `A flowva recreated full-stack rewards system using React and 
                Supabase, featuring a secure backend with real-time profile 
                updates, daily streak tracking, and dynamic reward unlocking. 
                The system allows users to accumulate points, track progress, 
                and receive instant feedback.
                `,
        link: "https://reward-system-chi.vercel.app/",
        tools: [
            {name: "ReactJs", logo: react},
            {name: "Supabase", logo: supabase},
            {name: "TailwindCSS", logo: tailwind} 
        ]
    },
    {
        id: 3,
        title: "Bookmark Manager",
        image: "./assets/projects/bookmark.png",
        desc: `
            A fullstack bookmark management app built with React, 
            TypeScript, and Next.js. Users can save, organize, 
            & search bookmarks with auto metadata fetching,
            and smooth interactive UI features.
            `,
        link: "https://manage-bookmarks.vercel.app/",
        tools: [
            {name: "NextJS", logo: nextjs},
            {name: "ReactJs", logo: react},
            {name: "TypeScript", logo: ts},
            {name: "Chakra-UI", logo: chakra},
            {name: "Prisma", logo: prisma}
        ]
    },
    {
        id: 4,
        title: "Ecommerce Platform",
        image: "./assets/projects/istore.png",
        desc: `
            A full-stack e-commerce web application built with React, 
            TypeScript, Redux, Tailwind CSS, Node.js, Express, and MongoDB.
            Features include user auth, admin product management, 
            cart, dynamic search & filtering, and secure Stripe 
            checkout.
        `,
        link: "https://i-store-xi-lime.vercel.app/",
        tools: [
            {name: "ReactJS", logo: react},
            {name: "TypeScript", logo: ts},
            {name: "ExpressJS", logo: express},
            {name: "TailwindCSS", logo: tailwind},
            {name: "Mongoose", logo: mongoose}
        ]
    },
    {
        id: 5,
        title: "Task UI Dashboard",
        image: "./assets/projects/taskui.png",
        desc: `
            A dynamic task management feature that allows users to add tasks with 
            assigned priority levels. Users can select multiple priorities
             (High, Medium, Low), dynamically change color of flag icon corresponding to
            chosen priority.
        `,
        link: "https://todo-ui-tawny.vercel.app/",
        tools: [
            {name: "NextJS", logo: nextjs},
            {name: "ReactJS", logo: react},
            {name: "TypeScript", logo: ts},
            {name: "Chakra", logo: chakra}
        ]
    },
    {
        id: 6,
        title: "Mind App",
        image: "./assets/projects/mindapp.png",
        desc: `
            A React + TypeScript note-taking app with folder organization, live search, dark mode, 
            and customizable note colors. Users can create, edit,
            delete, organize notes under specific folders, and
            persist data.
        `,
        link: "https://mind-app-nine.vercel.app/",
        tools: [
            {name: "ReactJS", logo: react},
            {name: "TypeScript", logo: ts},
            {name: "TailwindCSS", logo: tailwind}
        ]
    },
    {
        id: 6,
        title: "Image Editor",
        image: "./assets/projects/editor.png",
        desc: `
            A web application that allows users to edit images with different filter options and downloading it in one click.
        `,
        link: "https://ayo-editor.netlify.app/",
        tools: [
            {name: "HTML", logo: html},
            {name: "JavaScript", logo: js},
            {name: "CSS", logo: css}
        ]
    },
    
    {
        id: 7,
        title: "Real Estate App",
        image: "./assets/projects/estate.png",
        desc: `
            A web application that allows users to browse and search for real estate listings with different filter options.
        `,
        link: "https://my-realestate-app.netlify.app/",
        tools: [
            {name: "ReactJs", logo: react},
            {name: "TypeScript", logo: ts},
            {name: "TailwindCSS", logo: tailwind}
        ]
    },
    

]
 
// POPULATING PROJECT SECTION
document.querySelector(".project-content").innerHTML = projects.map((project) => {
    return (
        `
        <div class="project reveal">
            <img src=${project.image} alt="">
            <div class="project-layer-wrapper">
                <div class="project-layer">
                    <h2>${project.title}</h2>
                    <p>${project.desc.slice(0, 300)}...</p>
                    <div class="tools">
                        <h3>Stack</h3>  
                        <div class="tool-img">
                        ${project.tools.map(tool => (
                            `
                                <div class="tool px-2" title=${tool.name}>
                                    <img src=${tool.logo} alt="">
                                </div>
                            `
                        )).join(" ")}
                        </div>
                    </div>
                    <a target='_blank' href=${project.link}><i class="fas fa-arrow-up-right-from-square"></i></a>
                </div>
            </div>
        </div>
        `
    )
}).join(" ")
