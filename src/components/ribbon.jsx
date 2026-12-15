import React, { Component } from 'react';
import Navbar from 'react-bootstrap/Navbar'
import Dropdown from 'react-bootstrap/Dropdown'
import DropdownButton from 'react-bootstrap/DropdownButton'
import Nav from 'react-bootstrap/Nav'
import styled, { keyframes } from 'styled-components';
import logo from './images/logo.svg';

/* Slow beacon sweep like an old nav-sat transponder */
const ledPulse = keyframes`
    0%, 100% { opacity: 1; }
    50% { opacity: 0.25; }
`;

/* Classic CRT refresh scanline drifting down the bezel */
const scanDrift = keyframes`
    0% { transform: translateY(-100%); }
    100% { transform: translateY(2000%); }
`;

const Stylebar = styled(Navbar)`
    background: repeating-linear-gradient(
        180deg,
        #101d1c 0px,
        #101d1c 3px,
        #0c1716 3px,
        #0c1716 4px
    );
    border-top: 2px solid #3cf2b0;
    border-bottom: 2px solid #3cf2b0;
    box-shadow: 0 0 18px rgba(60, 242, 176, 0.35);
    min-height: 6vh;
    min-width: 100vw;
    font-family: "Courier New", Courier, monospace;
    font-weight: bold;
    color: #ffb347;
    position: relative;
    overflow: hidden;
`;

/* Faint phosphor scanline sweeping the bar */
const Scanline = styled.span`
    pointer-events: none;
    position: absolute;
    left: 0;
    width: 100%;
    height: 2px;
    background: rgba(60, 242, 176, 0.08);
    animation: ${scanDrift} 6s linear infinite;
`;

const BrandTag = styled(Navbar.Brand)`
    color: #ffb347 !important;
    font-family: "Courier New", Courier, monospace;
    font-weight: bold;
    letter-spacing: 2px;
    text-transform: uppercase;
    text-shadow: 0 0 8px rgba(255, 179, 71, 0.6);
    &:hover { color: #ffd28a !important; }

    img.logo {
        animation: ${ledPulse} 2.4s ease-in-out infinite;
        filter: drop-shadow(0 0 6px rgba(60, 242, 176, 0.8));
        margin-right: 10px;
    }
`;

const ModeSelect = styled(DropdownButton)`
    .dropdown-toggle {
        font-family: "Courier New", Courier, monospace;
        font-weight: bold;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: #101d1c !important;
        background-color: #3cf2b0 !important;
        border: 1px solid #7dffc4;
        box-shadow: 0 0 10px rgba(60, 242, 176, 0.5);
        border-radius: 0;
    }
    .dropdown-menu {
        background-color: #0d1b1a;
        border: 1px solid #3cf2b0;
        border-radius: 0;
        font-family: "Courier New", Courier, monospace;
    }
    .dropdown-item {
        color: #ffb347;
        font-family: "Courier New", Courier, monospace;
        &:hover, &:focus {
            background-color: #1a3f36;
            color: #ffffff;
        }
    }
`;

export default class ribbon extends Component {
    render() {
        return (
            <Stylebar bg="dark" variant="dark">
                <Scanline />
                <BrandTag href="#home">
                    <img
                    alt='<logo>'
                    src={logo}
                    height='34' width='34'
                    className='logo'
                    />
                Orbital Investments LLC
                </BrandTag>
                <Nav className="mr-auto" />
                <ModeSelect alignRight
                title="Mode"
                id="dropdown-menu-align-right">
                <Dropdown.Item eventKey="1">0 Idling</Dropdown.Item>
                <Dropdown.Item eventKey="2">1 Personell</Dropdown.Item>
                <Dropdown.Item eventKey="3">2 Market Tool</Dropdown.Item>
                <Dropdown.Item eventKey="4">3 Cryptozoo</Dropdown.Item>
                <Dropdown.Item eventKey="5">4 Experimental</Dropdown.Item>
                </ModeSelect>
            </Stylebar>
        )
    }
}
