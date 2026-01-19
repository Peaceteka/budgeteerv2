import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Card, Table, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, ChartData } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

// Register the required Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

interface BudgetItem {
  id: number;
  category: string;
  amount: number;
  color: string;
  percentage: number;
}

const Budget: React.FC = () => {
  const navigate = useNavigate();
  
  const handleGoToLogin = () => {
    navigate('/login');
  };

  const [income, setIncome] = useState<number>(0);
  const [currency, setCurrency] = useState<string>('Ksh.');
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: 1, category: 'Pension & Insurance', amount: 0, color: '#FF6384', percentage: 0 },
    { id: 2, category: 'Miscellaneous', amount: 0, color: '#36A2EB', percentage: 0 },
    { id: 3, category: 'Housing', amount: 0, color: '#FFCE56', percentage: 0 },
    { id: 4, category: 'Utilities', amount: 0, color: '#4BC0C0', percentage: 0 },
    { id: 5, category: 'Food', amount: 0, color: '#9966FF', percentage: 0 },
    { id: 6, category: 'Transportation', amount: 0, color: '#FF9F40', percentage: 0 },
    { id: 7, category: 'Clothing', amount: 0, color: '#8AC24A', percentage: 0 },
    { id: 8, category: 'Medical/Health', amount: 0, color: '#E91E63', percentage: 0 },
    { id: 9, category: 'Personal', amount: 0, color: '#00BCD4', percentage: 0 },
    { id: 10, category: 'Recreation', amount: 0, color: '#FFC107', percentage: 0 },
    { id: 11, category: 'Debts', amount: 0, color: '#9C27B0', percentage: 0 },
  ]);

  // Update budget calculations when income changes
  useEffect(() => {
    if (income > 0) {
      const updatedItems = budgetItems.map(item => {
        // Calculate amounts based on standard budget percentages
        let amount = 0;
        switch(item.category) {
          case 'Pension & Insurance': amount = income * 0.15; break;
          case 'Miscellaneous': amount = income * 0.10; break;
          case 'Housing': amount = income * 0.25; break;
          case 'Utilities': amount = income * 0.05; break;
          case 'Food': amount = income * 0.12; break;
          case 'Transportation': amount = income * 0.10; break;
          case 'Clothing': amount = income * 0.05; break;
          case 'Medical/Health': amount = income * 0.05; break;
          case 'Personal': amount = income * 0.05; break;
          case 'Recreation': amount = income * 0.05; break;
          case 'Debts': amount = income * 0.03; break;
        }
        return { ...item, amount: Number(amount.toFixed(2)) };
      });
      setBudgetItems(updatedItems);
    }
  }, [income]);

  // Calculate total budget and balance
  const totalBudget = budgetItems.reduce((sum, item) => sum + item.amount, 0);
  const balance = income - totalBudget;

  // Format currency
  const formatCurrency = (value: number): string => {
    return `${currency} ${value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Prepare data for the chart
  const chartData: ChartData<'doughnut', number[], string> = {
    labels: budgetItems.map(item => item.category),
    datasets: [
      {
        data: budgetItems.map(item => item.amount),
        backgroundColor: budgetItems.map(item => item.color),
        borderWidth: 1,
      },
    ],
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Budget Planner</h2>
        <div>
          <Button 
            variant="outline-secondary" 
            onClick={handleGoToLogin}
            className="me-2"
          >
            Home
          </Button>
          <Button 
            variant="outline-primary" 
            onClick={() => window.history.back()}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="mb-4">
            <Card.Body>
              <h5 className="mb-3">Income & Currency</h5>
              <Form.Group className="mb-3">
                <Form.Label>Monthly Income ({currency})</Form.Label>
                <Form.Control
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value) || 0)}
                  placeholder="Enter your monthly income"
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Currency</Form.Label>
                <Form.Select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="Ksh.">Kenyan Shilling (Ksh.)</option>
                  <option value="$">US Dollar ($)</option>
                  <option value="€">Euro (€)</option>
                  <option value="£">Pound Sterling (£)</option>
                </Form.Select>
              </Form.Group>
            </Card.Body>
          </Card>

          <Card>
            <Card.Body>
              <h5 className="mb-3">Budget Distribution</h5>
              <div style={{ height: '300px' }}>
                <Doughnut
                  data={chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'right',
                      },
                      tooltip: {
                        callbacks: {
                          label: (context) => {
                            const label = context.label || '';
                            const value = context.raw as number;
                            const percentage = ((value / totalBudget) * 100).toFixed(1);
                            return `${label}: ${formatCurrency(value)} (${percentage}%)`;
                          },
                        },
                      },
                    },
                  }}
                />
              </div>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card>
            <Card.Body>
              <h5 className="mb-4">Budget Allocation</h5>
              <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                <Table hover>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th className="text-end">Budget</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetItems.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <div
                              style={{
                                width: '12px',
                                height: '12px',
                                backgroundColor: item.color,
                                borderRadius: '2px',
                                marginRight: '8px',
                              }}
                            />
                            {item.category}
                          </div>
                        </td>
                        <td className="text-end">{formatCurrency(item.amount)}</td>
                      </tr>
                    ))}
                    <tr className="table-active">
                      <td><strong>Total</strong></td>
                      <td className="text-end"><strong>{formatCurrency(totalBudget)}</strong></td>
                    </tr>
                    <tr className={balance >= 0 ? 'table-success' : 'table-danger'}>
                      <td><strong>Balance</strong></td>
                      <td className="text-end"><strong>{formatCurrency(balance)}</strong></td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <footer className="text-center text-muted mt-4">
        <p>Made by Peace Teka using React.JS</p>
      </footer>
    </Container>
  );
};

export default Budget;
