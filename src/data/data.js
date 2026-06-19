import { FiUsers, FiActivity, FiTrendingUp, FiFileText, FiThumbsDown, FiClock } from "react-icons/fi";

export const stats = [
    {
        title: "Followers",
        value: "24.8K",
        change: "+12%",
        trend: "up",
        icon: FiUsers
    },
    {
        title: "Engagement",
        value: "8.6%",
        change: "+4%",
        trend: "up",
        icon: FiActivity
    },
    {
        title: "Reach",
        value: "120K",
        change: "+18%",
        trend: "up",
        icon: FiTrendingUp
    },
    {
        title: "Posts",
        value: "248",
        change: "+9%",
        trend: "up",
        icon: FiFileText
    },
    {
        title: "Unfollows",
        value: "320",
        change: "-6%",
        trend: "down",
        icon: FiThumbsDown
    },
    {
        title: "Avg. Response Time",
        value: "2.4h",
        change: "-12%",
        trend: "down",
        icon: FiClock
    },
    {
        title: "Story Views",
        value: "8.2K",
        change: "-3%",
        trend: "down",
        icon: FiActivity
    }
];


export const chartData = [
    { month: "Jan", followers: 1200 },
    { month: "Feb", followers: 1800 },
    { month: "Mar", followers: 2600 },
    { month: "Apr", followers: 3200 },
    { month: "May", followers: 4100 },
    { month: "Jun", followers: 5200 },
    { month: "Jul", followers: 6400 },
    { month: "Aug", followers: 7200 },
    { month: "Sep", followers: 8100 },
    { month: "Oct", followers: 9300 },
    { month: "Nov", followers: 10400 },
    { month: "Dec", followers: 11800 },
];

export const chartData7 = [
    { day: "Mon", followers: 4200 },
    { day: "Tue", followers: 4350 },
    { day: "Wed", followers: 4500 },
    { day: "Thu", followers: 4700 },
    { day: "Fri", followers: 4900 },
    { day: "Sat", followers: 5100 },
    { day: "Sun", followers: 5200 },
];

export const chartData30 = [
    { week: "W1", followers: 3200 },
    { week: "W2", followers: 3900 },
    { week: "W3", followers: 4500 },
    { week: "W4", followers: 5200 },
    { week: "W5", followers: 5800 },
];

export const chartData90 = [
    { month: "Apr", followers: 2600 },
    { month: "May", followers: 4100 },
    { month: "Jun", followers: 5200 },
    { month: "Jul", followers: 6400 },
    { month: "Aug", followers: 7200 },
    { month: "Sep", followers: 8100 },
];

export const posts = [
    {
        id: 1,
        title: "React Tips",
        likes: 1240,
        comments: 84,
        shares: 42
    },
    {
        id: 2,
        title: "CSS Secrets",
        likes: 980,
        comments: 52,
        shares: 30
    },
    {
        id: 3,
        title: "JavaScript Tricks",
        likes: 1760,
        comments: 120,
        shares: 61
    },
    {
        id: 4,
        title: "UX Design Principles",
        likes: 1420,
        comments: 95,
        shares: 48
    },
    {
        id: 5,
        title: "Node.js Performance Hacks",
        likes: 2100,
        comments: 134,
        shares: 72
    }
];

export const activities = [
    "Instagram followers increased by 12%",
    "Top performing post gained 1.7K likes",
    "Engagement rate reached 8.6%",
    "Page reach increased by 18%",
    "New milestone: 25K total followers",
    "Average comments per post rose by 15%",
    "Weekly reach crossed 120K impressions",
    "Content shares grew steadily over the last quarter"
];
