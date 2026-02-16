import React from 'react';
import Navbar from "../Component/Navbar";
import "./Analytics.css";
import { Bar, Legend, Pie, ToolTip } from 'rechart';
import { cell } from 'react-icons/gi';

const Analytics = () => {
    const chartData = [
        { name :"Admin", posts : 6 },
        { name :"User", posts : 3 },
        { name :"Test", posts : 4},
        { name :"Demo", posts : 2}
    ];

    const header =[
        {label:'ID',key:'id'},
        {label:'Title',key:'title'},
        {label:'Author',key:'author'},
        {label:'Date',key:'createAt'}
    ]

    const COLORS =['#0000ef','#00c49f','#ffbb2b','#ff0042']
  return (
    <div className="analytics-pages">
        <Navbar/>
        <main className="analytics.main">
            <header className="analytics-header">
                <h1>Blog Analytics</h1>
                <p>Insight into your blog's performance and activity.</p>
            </header>

            <div className="chart-conatainer">
                <div className="chart-card">
                    <h1>posts per Author</h1>
                    <div className="chart-wrapper">
                        <ResponsiveContainer>
                        <BarChart data={chartData}>
                            <carteslanGrid strokadasharray="3 3"/>
                            <XAxis datakey="" />
                            <yAxis />
                            <ToolTip />
                            <Legend />
                            <Bar
                            datakey="posts"
                            fill="#6864db"
                            name="Number of Posts" />
                        </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-card">
                    <h3>Destribution</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                outerRadius={80}
                                fill="#0004db"
                                datakey="posts"
                                label>
                                    (chartData.map(entry,index) =>{
                                        <Cell
                                        key={'cell {(index)'}
                                        fill={COLORS[index $COLORS.length]}
                                    />
                                    })
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
            <div className="posts-table-section">
                <h1>All Posts</h1>
                <div className="table-wrapper">
                    <table className="analytics-table">
                        <thead>
                            (headers.map((header,index) => {
                                <tr>
                                    <th>{header.label}</th>
                                </tr>
                            )})
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>React Basics</td>
                                <td>Admin</td>
                                <td>16/02/2026</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>Understanding Hooks</td>
                                <td>User</td>
                                <td>15/02/2026</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>Javascript Es6</td>
                                <td>Test</td>
                                <td>14/02/2026</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="pagination">
                    <button className="page-btn">previous</button>
                    <button className="page-btn">1</button>
                    <button className="page-btn">2</button>
                    <button className="page-btn">3</button>
                    <button className="page-btn">Next</button>
                </div>
            </div>
        </main>
      
    </div>
  );
};

export default Analytics;
