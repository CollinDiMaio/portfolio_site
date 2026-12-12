
export type Project = {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    status: string;
    liveUrl?: string;
    repoUrl?: string;
};

export const projects: Project[] = [
    {
        id: 'liftr',
        title: 'Liftr',
        description: 'A weightlifting workout tracker with a focus on local-first design.',
        image: 'images/liftr.jpg',
        technologies: ['React Native', 'TypeScript', 'Expo'],
        status: 'In-Progress',
        repoUrl: 'https://github.com/CollinDiMaio/Liftr'
    },

    {
        id: 'coffee_quality_predictor',
        title: 'Coffee Quality Predictor',
        description: 'A machine learning model trained on coffee lot data to predict coffee cupping quality.',
        image: 'images/coffeeModelImportance.png',
        technologies: ['Python', 'Pandas', 'Scikit Learn'],
        status: 'Complete',
        repoUrl: 'https://github.com/CollinDiMaio/coffee-quality-predictor'
    },

    {
        id: 'portfolio_site',
        title: 'Portfolio Site',
        description: 'A simple static web page that serves as a showcase of my projects.',
        image: 'images/portfolio.png',
        technologies: ['HTML', 'CSS', 'TypeScript', 'Svelte', 'Sveltekit'],
        status: 'Complete'
    },
];