import React from 'react';

function RepoCard({ repo }) {
    return (
        <div className="repoCard">
            <h4>{repo?.name}</h4>
            {repo?.description && <p>{repo?.description}</p>}
            <div className="repo-numeros">
                <p>
                    <i className="bi bi-star-fill" />
                    {repo?.stargazers_count}
                </p>
                <p>
                    <i className="bi bi-fork-knife" />
                    {repo?.forks}
                </p>
                <p>
                    <i className="bi bi-code" />
                    {repo?.language}
                </p>
            </div>
        </div>
    );
}

export default RepoCard;
