import React, { Component } from 'react'

class User extends Component {
render() {
    const { id, name, email, age, role} = this.props
    const badgeMap = {
        'Frontend Dev': 'bg-primary',
        'Data Analyst': 'bg-warning text-dark',
        'UI/UX Designer': 'bg-success',
        'Project Manager': 'bg-dark',
        'Backend Dev': 'bg-secondary',
        'QA Engineer': 'bg-info text-dark'
    };

    const roleClass = badgeMap[role];
    return (
    <div className="user-row">
        <div>{id}</div>
        <div>{name}</div>
        <div>{email}</div>
        <div>{age}</div>
        <div>
            <span className={`badge ${roleClass}  badge-role`}>{role}</span>
        </div>
        <div className="action-icons">
            <i className="bi bi-pencil-square" title="Edit"></i>
            <i className="bi bi-trash" title="Delete"></i>
        </div>
    </div>
    )
}
}

export default User