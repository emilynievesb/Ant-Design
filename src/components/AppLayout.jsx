import { Layout, Menu, Badge, Avatar, Space } from 'antd';
import {
    DashboardOutlined,
    FormOutlined,
    TableOutlined,
    UserOutlined,
    CheckCircleOutlined,
    WarningOutlined,
    AccountBookOutlined,
    EditOutlined,
    SearchOutlined,
    QuestionCircleOutlined,
    BellOutlined,
    TranslationOutlined,
    CaretDownOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

const menuItems = [
    {
        key: 'dashboard',
        icon: <DashboardOutlined />,
        label: 'Dashbaord',
        children: [
            { key: 'analysis', label: 'Analysis' },
            { key: 'monitor', label: 'Monitor' },
            { key: 'workplace', label: 'Workplace' },
        ],
    },
    { key: 'form', icon: <FormOutlined />, label: 'Form', children: [{ key: 'form-basic', label: 'Basic Form' }] },
    { key: 'list', icon: <TableOutlined />, label: 'List', children: [{ key: 'list-basic', label: 'Basic List' }] },
    { key: 'profile', icon: <UserOutlined />, label: 'Profile', children: [{ key: 'profile-basic', label: 'Basic Profile' }] },
    { key: 'result', icon: <CheckCircleOutlined />, label: 'Result', children: [{ key: 'result-success', label: 'Success' }] },
    { key: 'exception', icon: <WarningOutlined />, label: 'Exception', children: [{ key: '404', label: '404' }] },
    { key: 'account', icon: <AccountBookOutlined />, label: 'Account', children: [{ key: 'account-center', label: 'Account Center' }] },
    { key: 'graphic', icon: <EditOutlined />, label: 'Graphic Editor', children: [{ key: 'flow', label: 'Flow' }] },
];

export default function AppLayout({ children }) {
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider width={208}>
                {/* Logo */}
                <div className="sidebar-logo" style={{ height: 64 }}>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <rect width="28" height="28" rx="4" fill="transparent" />
                        <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="none" stroke="#1677ff" strokeWidth="2" />
                        <path d="M14 8L20 11.5V18.5L14 22L8 18.5V11.5L14 8Z" fill="#1677ff" />
                    </svg>
                    <span className="sidebar-logo-text">Ant Design Pro</span>
                </div>
                <Menu
                    mode="inline"
                    defaultSelectedKeys={['analysis']}
                    defaultOpenKeys={['dashboard']}
                    items={menuItems}
                    style={{ borderRight: 0, paddingTop: 8 }}
                />
            </Sider>
            <Layout>
                <Header className="app-header">
                    <Space size={20}>
                        <SearchOutlined className="header-icon" style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16 }} />
                        <QuestionCircleOutlined className="header-icon" style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16 }} />
                        <Badge count={11} size="small">
                            <BellOutlined style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16 }} />
                        </Badge>
                        <Space size={8} style={{ cursor: 'pointer' }}>
                            <Avatar size={24} style={{ background: '#1677ff' }}>
                                S
                            </Avatar>
                            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>Serati Ma</span>
                            <CaretDownOutlined style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10 }} />
                        </Space>
                        <TranslationOutlined className="header-icon" style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16 }} />
                    </Space>
                </Header>
                <Content className="main-content">{children}</Content>
            </Layout>
        </Layout>
    );
}
