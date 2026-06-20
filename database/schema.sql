-- PostgreSQL Schema for Apex Quantum AI Ecosystem
-- Safe, institutional-grade transaction logs and multi-agent directives

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(100) DEFAULT 'Senior Quant Developer',
    two_factor_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS portfolios (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    balance NUMERIC(15, 2) DEFAULT 1000000.00,
    equity NUMERIC(15, 2) DEFAULT 1000000.00,
    leverage INT DEFAULT 100,
    broker_id VARCHAR(50) DEFAULT 'OANDA',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS positions (
    id VARCHAR(50) PRIMARY KEY,
    symbol VARCHAR(20) NOT NULL,
    direction VARCHAR(10) NOT NULL, -- BUY/SELL
    size NUMERIC(10, 4) NOT NULL,
    entry_price NUMERIC(12, 5) NOT NULL,
    current_price NUMERIC(12, 5) NOT NULL,
    sl_price NUMERIC(12, 5),
    tp_price NUMERIC(12, 5),
    unrealized_pnl NUMERIC(15, 2) DEFAULT 0.00,
    strategy VARCHAR(100),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS historical_journal (
    id VARCHAR(50) PRIMARY KEY,
    symbol VARCHAR(20) NOT NULL,
    direction VARCHAR(10) NOT NULL,
    size NUMERIC(10, 4) NOT NULL,
    entry_price NUMERIC(12, 5) NOT NULL,
    exit_price NUMERIC(12, 5) NOT NULL,
    realized_pnl NUMERIC(15, 2) NOT NULL,
    duration_minutes INT NOT NULL,
    strategy VARCHAR(100),
    exit_reason VARCHAR(255),
    notes TEXT,
    closed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexing for high speed quant query scans
CREATE INDEX IF NOT EXISTS idx_positions_symbol ON positions(symbol);
CREATE INDEX IF NOT EXISTS idx_historical_journal_strategy ON historical_journal(strategy);
