/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

/**
 * Updates CSS custom properties on a container element to track pointer coordinates relative to its boundaries.
 * This is used for creating highly dynamic spotlight background glow highlights on glass cards.
 */
export function handleSpotlightMouseMove(e: React.MouseEvent<HTMLElement>) {
  const container = e.currentTarget;
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  // Set percentage string
  container.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
  container.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
}

/**
 * Handles smooth magnetic pull effect for interactive layout buttons.
 */
export function handleMagneticMouseMove(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px) scale(1.03)`;
}

export function handleMagneticMouseLeave(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  btn.style.transform = `translate(0px, 0px) scale(1)`;
}

/**
 * Generates initial random statistics for the waiting list.
 */
export function getWaitlistStats() {
  const baseCount = 14328;
  const targetLaunch = new Date('2026-10-31T00:00:00Z');
  return {
    totalWaiters: baseCount,
    targetLaunch,
  };
}

/**
 * Navigation helper to perform zero-reload client-side navigation.
 * Updates history state and fires a popstate event so listeners are notified.
 */
export function navigateTo(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}



const SITE_URL = 'https://pride.nexaflowtech.com';

/** Keeps the page title and canonical link in step with the current route. */
export function setPageMeta(title: string, path: string) {
  document.title = title;
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = SITE_URL + (path === '/' ? '/' : path);
}
