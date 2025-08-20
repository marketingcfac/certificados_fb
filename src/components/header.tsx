import React from 'react';
import {FlaskConical} from 'lucide-react';
import {SmartCategorizationTool} from './smart-categorization-tool';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-primary">
            CertiList
          </h1>
        </div>
        <SmartCategorizationTool />
      </div>
    </header>
  );
}
