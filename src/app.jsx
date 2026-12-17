class IssueFilter extends React.Component {
    render() {
        return (
            <div>This is a placeholder for the Issue Filter.</div>
        );
    }
}

class IssueTable extends React.Component {
    render() {
        const rowStyle = {border: "1px solid silver", padding: 6};
        const issueRows = issues.map(issue => <IssueRow rowStyle={rowStyle} issue={issue}/>);
        return (
            <table className="bordered-table">
                <thead>
                    <tr>
                        <th>ID</th> 
                        <th>STATUS</th>
                        <th>TITLE</th>
                        <th>OWNER</th>
                        <th>CREATED</th>
                        <th>EFFORT</th>
                        <th>DUE DATE</th>
                        <th>TITLE</th>
                    </tr>
                </thead>
                <tbody>
                    {issueRows}
                </tbody>
            </table>
        );
    }
}

class IssueRow extends React.Component {
    render() {
        const issue = this.props.issue;
        return(
            <tr>
                <td>{issue.id}</td>
                <td>{issue.status}</td>
                <td>{issue.title}</td>
                <td>{issue.owner}</td>
                <td>{issue.created.toLocaleDateString()}</td>
                <td>{issue.effort}</td>
                <td>{issue.due ? issue.due.toLocaleDateString() : 'N/A'}</td>
                <td>{issue.title}</td>
            </tr>
        )
    }
}

class IssueAdd extends React.Component {
    render() {
        return (
            <div>This is a placeholder for the Issue Add.</div>
        );
    }
}

class IssueList extends React.Component {
  render() {
    return (
      <React.Fragment>
        <h1>Issue List</h1>
        <IssueFilter />
        <hr />        
        <IssueTable />
        <hr />
        <IssueAdd />
      </React.Fragment>
    );
  }
}

const issues = [
  {
    id: 1, status: 'New', owner: 'Ravan', effort: 5,
    created: new Date('2018-08-15'), due: undefined,
    title: 'Error in console when clicking Add',
  },
  {
    id: 2, status: 'Assigned', owner: 'Eddie', effort: 14,
    created: new Date('2018-08-16'), due: new Date('2018-08-30'),
    title: 'Missing bottom border on panel',
  },
  {
    id: 3, status: 'Fixed', owner: 'Pieta', effort: 3,
    created: new Date('2018-08-17'), due: new Date('2018-08-22'),
    title: 'Login button misaligned on mobile screens',
  },
  {
    id: 4, status: 'Closed', owner: 'Ravan', effort: 8,
    created: new Date('2018-08-18'), due: new Date('2018-08-25'),
    title: 'Database timeout when exporting large CSV',
  },
  {
    id: 5, status: 'New', owner: 'Sarah', effort: 2,
    created: new Date('2018-08-19'), due: undefined,
    title: 'Typo in user profile validation message',
  },
  {
    id: 6, status: 'Assigned', owner: 'Eddie', effort: 21,
    created: new Date('2018-08-20'), due: new Date('2018-09-10'),
    title: 'Implement dark mode toggle in settings',
  },
  {
    id: 7, status: 'New', owner: 'Pieta', effort: 1,
    created: new Date('2018-08-21'), due: undefined,
    title: 'Footer links open in same tab instead of new tab',
  },
  {
    id: 8, status: 'Fixed', owner: 'Sarah', effort: 5,
    created: new Date('2018-08-22'), due: new Date('2018-08-28'),
    title: 'Search filter resets when navigating back',
  },
  {
    id: 9, status: 'Closed', owner: 'Eddie', effort: 13,
    created: new Date('2018-08-23'), due: new Date('2018-09-02'),
    title: 'Session expires too quickly during form entry',
  },
  {
    id: 10, status: 'Assigned', owner: 'Ravan', effort: 8,
    created: new Date('2018-08-24'), due: new Date('2018-09-05'),
    title: 'Add pagination controls to the issues table',
  },
  {
    id: 11, status: 'New', owner: 'Sarah', effort: 3,
    created: new Date('2018-08-25'), due: undefined,
    title: 'Avatar image fails to load for new accounts',
  },
  {
    id: 12, status: 'Fixed', owner: 'Pieta', effort: 5,
    created: new Date('2018-08-26'), due: new Date('2018-09-01'),
    title: 'Duplicate API request fired on form submit',
  },
];

ReactDOM.render(<IssueList />, document.getElementById('content'));

