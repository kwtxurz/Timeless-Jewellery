/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CollectionItem {
  id: string;
  name: string;
  price: string;
  rawPrice: number;
  image: string;
  description: string;
  details: string[];
}

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  image?: string;
}

export interface QuizStep {
  id: string;
  title: string;
  subtitle: string;
  options: QuizOption[];
  category: 'type' | 'metal' | 'gemstone' | 'engraving';
}
