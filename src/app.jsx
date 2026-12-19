class IssueFilter extends React.Component {
    render() {
        return (
            <div>This is a placeholder for the Issue Filter.</div>
        );
    }
}

class IssueTable extends React.Component {    
    render() {        
        const issueRows = this.props.issues.map(issue => <IssueRow  key={issue.id} issue={issue}/>);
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
            </tr>
        )
    }
}

class IssueAdd extends React.Component {
    constructor() {
        super();
        this.handleSubmit = this.handleSubmit.bind(this);
    }
    handleSubmit(e) {
        e.preventDefault();
        const form = document.forms.issueAdd;
        const issue = {
            owner: form.owner.value,
            title: form.title.value,
            status: 'New',
        }
        this.props.createIssue(issue);
        form.owner.value = ""; form.title.value = "";
    }

    render() {
        return (
            <form name="issueAdd" onSubmit={e => {this.handleSubmit(e)}}>
                <input type="text" name="owner" placeholder="Owner" />
                <input type="text" name="title" placeholder="Title" />
                <button>Add</button>
            </form>                
        );
    }
}

class IssueList extends React.Component {
    constructor() {
        super();
        this.state = {issues: []};
    }
    componentDidMount() {
        this.loadData();
    }
    loadData() {
        setTimeout(() => {
            this.setState({issues: initialIssues});
        }, 500);
    }

    createIssue(issue) {
        issue.id = this.state.issues.length + 1;
        issue.created = new Date();
        const newIssuesList = this.state.issues.slice();
        newIssuesList.push(issue);
        this.setState({issues: newIssuesList});
    }
    render() {
        return (
        <React.Fragment>
            <h1>Issue List</h1>
            <IssueFilter />
            <hr />        
            <IssueTable issues={this.state.issues} />
            <hr />
            <IssueAdd createIssue={this.createIssue.bind(this)} />
        </React.Fragment>
        );
    }
}

const initialIssues = [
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
  }
];

ReactDOM.render(<IssueList />, document.getElementById('content'));