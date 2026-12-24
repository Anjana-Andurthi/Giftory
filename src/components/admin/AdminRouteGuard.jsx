import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import { useShop } from '../../hooks/useShop';
import { Badge, Button, Card, Input } from '../common';

/** Frontend demo role gate. Production access must be verified by a backend. */
export default function AdminRouteGuard({ children }) {
  const { isAdminAuthenticated } = useShop();
  if (isAdminAuthenticated) return children;
  return <Navigate to="/login?role=admin" replace />;
}
