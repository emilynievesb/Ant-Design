import { Row, Col, Tooltip, Grid } from 'antd';
import { InfoCircleOutlined, CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer } from 'recharts';
import { visitsAreaData, paymentsBarData } from '../data/mockData';

const { useBreakpoint } = Grid;

function TrendItem({ label, value, type }) {
    const Icon = type === 'up' ? CaretUpOutlined : CaretDownOutlined;
    const color = type === 'up' ? '#f5222d' : '#52c41a';

    return (
        <span
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 12,
                color: 'rgba(0,0,0,0.45)',
                whiteSpace: 'nowrap',
            }}
        >
            <span>{label}</span>
            <span style={{ color, fontWeight: 500 }}>{value}</span>
            <Icon style={{ color, fontSize: 10 }} />
        </span>
    );
}

function CardWrapper({ title, tooltip, children, footer, footerStyle }) {
    return (
        <div
            className="stat-card"
            style={{
                background: '#fff',
                borderRadius: 8,
                padding: '20px 24px 16px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
                border: '1px solid #f0f0f0',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <div style={{ marginBottom: 16 }}>
                <span
                    className="stat-card-title"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        fontSize: 14,
                        fontWeight: 500,
                        color: 'rgba(0,0,0,0.65)',
                        lineHeight: 1.4,
                    }}
                >
                    {title}
                    <Tooltip title={tooltip}>
                        <InfoCircleOutlined style={{ color: 'rgba(0,0,0,0.25)', marginLeft: 8 }} />
                    </Tooltip>
                </span>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</div>

            <div
                className="stat-card-footer"
                style={{
                    marginTop: 16,
                    paddingTop: 12,
                    borderTop: '1px solid #f0f0f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    fontSize: 12,
                    color: 'rgba(0,0,0,0.45)',
                    ...footerStyle,
                }}
            >
                {footer}
            </div>
        </div>
    );
}

export default function StatCards() {
    const screens = useBreakpoint();
    const isMobile = !screens.sm;

    const chartWidth = isMobile ? 100 : 120;
    const chartHeight = 46;

    return (
        <Row gutter={[16, 16]} justify="center" align="stretch" style={{ marginBottom: 24 }}>
            {/* Total Sales */}
            <Col xs={24} sm={12} lg={6} style={{ display: 'flex' }}>
                <CardWrapper
                    title="Total Sales"
                    tooltip="Sales information"
                    footer={
                        <>
                            <span>Daily Sales</span>
                            <span style={{ color: 'rgba(0,0,0,0.85)', fontWeight: 500 }}>$ 12,423</span>
                        </>
                    }
                >
                    <div
                        className="stat-card-value"
                        style={{
                            fontSize: 30,
                            fontWeight: 600,
                            color: 'rgba(0,0,0,0.88)',
                            lineHeight: 1.2,
                            marginBottom: 16,
                        }}
                    >
                        $ 126,560
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 12,
                            marginTop: 'auto',
                        }}
                    >
                        <TrendItem label="WoW Change" value="12%" type="up" />
                        <TrendItem label="DoD Change" value="11%" type="down" />
                    </div>
                </CardWrapper>
            </Col>

            {/* Visits */}
            <Col xs={24} sm={12} lg={6} style={{ display: 'flex' }}>
                <CardWrapper
                    title="Visits"
                    tooltip="Visits information"
                    footer={
                        <>
                            <span>Daily Visits</span>
                            <span style={{ color: 'rgba(0,0,0,0.85)', fontWeight: 500 }}>1,234</span>
                        </>
                    }
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                            gap: 16,
                            flex: 1,
                        }}
                    >
                        <div
                            className="stat-card-value"
                            style={{
                                fontSize: 30,
                                fontWeight: 600,
                                color: 'rgba(0,0,0,0.88)',
                                lineHeight: 1.2,
                            }}
                        >
                            8,846
                        </div>

                        <div
                            style={{
                                width: chartWidth,
                                height: chartHeight,
                                flexShrink: 0,
                            }}
                        >
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={visitsAreaData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#722ed1" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#722ed1" stopOpacity={0.2} />
                                        </linearGradient>
                                    </defs>
                                    <Area type="monotone" dataKey="y" stroke="#722ed1" fill="url(#visitGrad)" strokeWidth={2} dot={false} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </CardWrapper>
            </Col>

            {/* Payments */}
            <Col xs={24} sm={12} lg={6} style={{ display: 'flex' }}>
                <CardWrapper
                    title="Payments"
                    tooltip="Payments information"
                    footer={
                        <>
                            <span>Conversion Rate</span>
                            <span style={{ color: 'rgba(0,0,0,0.85)', fontWeight: 500 }}>60%</span>
                        </>
                    }
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                            gap: 16,
                            flex: 1,
                        }}
                    >
                        <div
                            className="stat-card-value"
                            style={{
                                fontSize: 30,
                                fontWeight: 600,
                                color: 'rgba(0,0,0,0.88)',
                                lineHeight: 1.2,
                            }}
                        >
                            6,560
                        </div>

                        <div
                            style={{
                                width: chartWidth,
                                height: chartHeight,
                                flexShrink: 0,
                            }}
                        >
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={paymentsBarData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                    <Bar dataKey="y" fill="#1677ff" radius={[1, 1, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </CardWrapper>
            </Col>

            {/* Operational Effect */}
            <Col xs={24} sm={12} lg={6} style={{ display: 'flex' }}>
                <CardWrapper
                    title="Operational Effect"
                    tooltip="Operational Effect"
                    footerStyle={{ justifyContent: 'space-between', flexWrap: 'wrap' }}
                    footer={
                        <>
                            <TrendItem label="WoW Change" value="12%" type="up" />
                            <TrendItem label="DoD Change" value="11%" type="up" />
                        </>
                    }
                >
                    <div
                        className="stat-card-value"
                        style={{
                            fontSize: 30,
                            fontWeight: 600,
                            color: 'rgba(0,0,0,0.88)',
                            lineHeight: 1.2,
                            marginBottom: 16,
                        }}
                    >
                        78%
                    </div>

                    <div style={{ marginTop: 'auto' }}>
                        <div
                            style={{
                                height: 8,
                                background: '#f5f5f5',
                                borderRadius: 999,
                                overflow: 'hidden',
                            }}
                        >
                            <div
                                style={{
                                    width: '78%',
                                    height: '100%',
                                    background: 'linear-gradient(90deg, #13c2c2 0%, #1677ff 100%)',
                                    borderRadius: 999,
                                }}
                            />
                        </div>
                    </div>
                </CardWrapper>
            </Col>
        </Row>
    );
}
