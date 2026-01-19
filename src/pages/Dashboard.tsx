import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Row, Col, Card } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      // Use a small timeout to ensure the sign-out completes before navigation
      setTimeout(() => {
        navigate('/login');
        // Force a full page reload to clear any remaining state
        window.location.reload();
      }, 100);
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const handleStartBudgeting = () => {
    navigate('/budget');
  };

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h1>Welcome, {user?.email}</h1>
        <Button variant="outline-danger" onClick={handleSignOut}>
          Sign Out
        </Button>
      </div>
      
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Body className="text-center p-5">
              <h2 className="mb-4">Welcome to Budgeteer!</h2>
              <p className="lead mb-4">
                Take control of your finances and start managing your budget effectively.
              </p>
              <Button 
                variant="primary" 
                size="lg" 
                onClick={handleStartBudgeting}
                className="px-5 py-3"
              >
                Click me to start your budgeting! 💰
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
