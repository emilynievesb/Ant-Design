import { Row, Col } from 'antd';
import StatCards from '../components/StatCards';
import SalesTrendSection from '../components/SalesTrendSection';
import OnlineSearchSection from '../components/OnlineSearchSection';
import SalesProportionSection from '../components/SalesProportionSection';
import StoreConversionSection from '../components/StoreConversionSection';
import TrafficPaymentsChart from '../components/TrafficPaymentsChart';

export default function Dashboard() {
  return (
    <div>
      <StatCards />
      <SalesTrendSection />
      <Row gutter={24} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={12}>
          <OnlineSearchSection />
        </Col>
        <Col xs={24} lg={12}>
          <SalesProportionSection />
        </Col>
      </Row>
      <StoreConversionSection />
      <TrafficPaymentsChart />
    </div>
  );
}
