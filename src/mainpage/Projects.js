import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
    const projects = [
        {
            title: 'Polaris Engine',
            languages: 'Python',
            date: '2026/02/20',
            description:
                'Made $170k with this. Half-automatic stock searcher and risk management system.',
            projectLink: 'https://github.com/Quinsh/polaris_engine',
            imageAlt: 'Polaris Engine stock analysis output',
            image: process.env.PUBLIC_URL + '/images/projects/polaris_engine.jpg',
        },
        {
            title: 'RSA Encrypted Messenger',
            languages: 'C',
            date: '2024/12/20',
            description:
                "An RSA based end-to-end encrypted messaging program for local networks, especially Grinnell Colleges' MATLAN. Messages are saved locally using file system. Multithreading is used for encryption/decryption and bi-directional message sending.",
            projectLink: 'https://github.com/yashmalikk/CSC213_Final_Project',
            imageAlt: 'Two terminal windows exchanging encrypted messages',
            image: process.env.PUBLIC_URL + '/images/projects/rsa-messenger.png',
        },
        {
            title: 'Neural Network Implementation',
            languages: 'C++',
            date: '2024/08/24',
            description:
                'Implementing neural network in C++. Benchmarked way how we use Keras: you can create models, add layers, specify learning rate, use different activations (RELU, SIGMOID, TANH, LINEAR, SOFTMAX), use different cost functions (MSE, BinaryCrossEntropy, CategoricalCrossEntropy), and choose among Stochastic Gradient Descent, Mini-Batch, and Batch.',
            projectLink: 'https://github.com/Quinsh/NeuralNetworkCpp',
            imageAlt: 'Neural network layers and connections during training',
            image: process.env.PUBLIC_URL + '/images/projects/neural-network.png',
        },
        {
            title: 'Fast Sudoku Solver',
            languages: 'C++',
            date: '2024/08/14',
            description:
                "Implementing Heuristics Backtracking for fast sudoku solving. Reference paper: 'A study of Sudoku solving algorithms'. Heuristics like Naked Pair, Naked Tuple, Hidden Pair, Hidden Tuple were used for constraint propagation. Used OpenCV for visual interface.",
            projectLink: 'https://github.com/Quinsh/FastSudokuSolver',
            imageAlt: 'Sudoku solver displaying a recognized grid and its solution',
            image: process.env.PUBLIC_URL + '/images/projects/sudoku-solver.png',
        },
    ];

    return (
        <section id="projects" className="portfolio-section">
            <h2>Projects</h2>
            <ul className="project-list">
                {projects.map(project => (
                    <li key={project.title}><ProjectCard {...project} /></li>
                ))}
            </ul>
        </section>
    );
};

export default Projects;
