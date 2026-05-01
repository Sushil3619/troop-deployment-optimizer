// Military Deployment Optimization Application
class MilitaryDeploymentOptimizer {
    constructor() {
        this.deploymentData = {
            missionTypes: ["Border_Security", "Peacekeeping", "Counter_Terrorism", "Humanitarian_Aid", "Training_Exercise"],
            threatLevels: ["Low", "Medium", "High", "Critical"],
            terrainTypes: ["Urban", "Rural", "Mountain", "Desert", "Forest"],
            weatherConditions: ["Clear", "Rainy", "Snowy", "Extreme"],
            
            parameters: {
                personnelRequired: {min: 50, max: 1000, default: 200},
                equipmentUnits: {min: 10, max: 200, default: 50},
                vehiclesRequired: {min: 5, max: 100, default: 20},
                supplyTons: {min: 1, max: 50, default: 10},
                distanceKm: {min: 10, max: 500, default: 100},
                durationDays: {min: 1, max: 365, default: 30},
                accessibilityScore: {min: 1, max: 10, default: 7},
                communicationQuality: {min: 1, max: 10, default: 7},
                populationDensity: {min: 0, max: 1000, default: 100},
                infrastructureScore: {min: 1, max: 10, default: 6},
                politicalStability: {min: 1, max: 10, default: 6},
                intelligenceLevel: {min: 1, max: 10, default: 6},
                availablePersonnel: {min: 100, max: 2000, default: 300},
                availableEquipment: {min: 20, max: 400, default: 80},
                availableVehicles: {min: 10, max: 200, default: 30},
                budgetAllocated: {min: 100000, max: 5000000, default: 1000000}
            },

            sampleScenarios: [
                {
                    name: "High-Risk Border Security",
                    missionType: "Border_Security",
                    threatLevel: "Critical",
                    terrainType: "Desert",
                    weatherCondition: "Extreme",
                    personnelRequired: 500,
                    equipmentUnits: 80,
                    vehiclesRequired: 40,
                    supplyTons: 25,
                    distanceKm: 250,
                    durationDays: 90,
                    accessibilityScore: 3,
                    communicationQuality: 4,
                    populationDensity: 10,
                    infrastructureScore: 2,
                    politicalStability: 3,
                    intelligenceLevel: 6,
                    availablePersonnel: 450,
                    availableEquipment: 70,
                    availableVehicles: 35,
                    budgetAllocated: 1500000
                },
                {
                    name: "Humanitarian Aid Mission",
                    missionType: "Humanitarian_Aid",
                    threatLevel: "Medium",
                    terrainType: "Urban",
                    weatherCondition: "Clear",
                    personnelRequired: 200,
                    equipmentUnits: 50,
                    vehiclesRequired: 20,
                    supplyTons: 15,
                    distanceKm: 100,
                    durationDays: 30,
                    accessibilityScore: 8,
                    communicationQuality: 7,
                    populationDensity: 500,
                    infrastructureScore: 6,
                    politicalStability: 7,
                    intelligenceLevel: 5,
                    availablePersonnel: 250,
                    availableEquipment: 60,
                    availableVehicles: 25,
                    budgetAllocated: 500000
                },
                {
                    name: "Counter-Terrorism Operation",
                    missionType: "Counter_Terrorism",
                    threatLevel: "High",
                    terrainType: "Urban",
                    weatherCondition: "Clear",
                    personnelRequired: 150,
                    equipmentUnits: 100,
                    vehiclesRequired: 15,
                    supplyTons: 8,
                    distanceKm: 50,
                    durationDays: 14,
                    accessibilityScore: 6,
                    communicationQuality: 8,
                    populationDensity: 800,
                    infrastructureScore: 7,
                    politicalStability: 5,
                    intelligenceLevel: 8,
                    availablePersonnel: 180,
                    availableEquipment: 120,
                    availableVehicles: 18,
                    budgetAllocated: 300000
                }
            ]
        };

        this.charts = {
            allocation: null,
            riskSuccess: null,
            costTrend: null
        };

        this.init();
    }

    init() {
        this.setupInputSynchronization();
        this.setupSampleLoading();
        this.setupNavigation();
        this.setupExport();
        
        setTimeout(() => {
            this.initializeCharts();
            this.updateAnalysis();
        }, 500);
    }

    setupInputSynchronization() {
        const numericParameters = [
            'personnelRequired', 'equipmentUnits', 'vehiclesRequired', 'supplyTons',
            'distanceKm', 'durationDays', 'accessibilityScore', 'communicationQuality',
            'populationDensity', 'infrastructureScore', 'politicalStability', 'intelligenceLevel',
            'availablePersonnel', 'availableEquipment', 'availableVehicles', 'budgetAllocated'
        ];
        
        const selectParameters = ['missionType', 'threatLevel', 'terrainType', 'weatherCondition'];

        numericParameters.forEach(param => {
            const rangeInput = document.getElementById(param);
            const numberInput = document.getElementById(`${param}-number`);
            
            if (rangeInput && numberInput) {
                rangeInput.addEventListener('input', (e) => {
                    numberInput.value = e.target.value;
                    this.debounceUpdate();
                });
                
                rangeInput.addEventListener('change', (e) => {
                    numberInput.value = e.target.value;
                    this.debounceUpdate();
                });
                
                numberInput.addEventListener('input', (e) => {
                    const value = Math.min(Math.max(e.target.value, rangeInput.min), rangeInput.max);
                    rangeInput.value = value;
                    e.target.value = value;
                    this.debounceUpdate();
                });
                
                numberInput.addEventListener('change', (e) => {
                    const value = Math.min(Math.max(e.target.value, rangeInput.min), rangeInput.max);
                    rangeInput.value = value;
                    e.target.value = value;
                    this.debounceUpdate();
                });
            }
        });

        selectParameters.forEach(param => {
            const selectElement = document.getElementById(param);
            if (selectElement) {
                selectElement.addEventListener('change', () => {
                    this.debounceUpdate();
                });
            }
        });
    }

    debounceUpdate() {
        clearTimeout(this.updateTimeout);
        this.updateTimeout = setTimeout(() => {
            this.updateAnalysis();
        }, 200);
    }

    setupSampleLoading() {
        const sampleButtons = document.querySelectorAll('[data-sample]');
        const loadSampleBtn = document.getElementById('loadSampleBtn');

        sampleButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const sampleIndex = parseInt(button.dataset.sample);
                this.loadSampleData(sampleIndex);
            });
        });

        if (loadSampleBtn) {
            loadSampleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.loadSampleData(1); // Load humanitarian aid as default
            });
        }
    }

    loadSampleData(index) {
        const sample = this.deploymentData.sampleScenarios[index];
        if (!sample) return;

        // Show loading notification
        this.showNotification(`Loading ${sample.name}...`, 'info');
        
        setTimeout(() => {
            // Load select values
            ['missionType', 'threatLevel', 'terrainType', 'weatherCondition'].forEach(param => {
                const element = document.getElementById(param);
                if (element && sample[param]) {
                    element.value = sample[param];
                }
            });

            // Load numeric values
            Object.keys(this.deploymentData.parameters).forEach(param => {
                if (sample[param] !== undefined) {
                    const rangeInput = document.getElementById(param);
                    const numberInput = document.getElementById(`${param}-number`);
                    
                    if (rangeInput && numberInput) {
                        rangeInput.value = sample[param];
                        numberInput.value = sample[param];
                    }
                }
            });

            this.updateAnalysis();
            this.showNotification(`${sample.name} loaded successfully!`, 'success');
        }, 800);
    }

    getCurrentValues() {
        const values = {};
        
        // Get select values
        ['missionType', 'threatLevel', 'terrainType', 'weatherCondition'].forEach(param => {
            const element = document.getElementById(param);
            if (element) {
                values[param] = element.value || element.options[0]?.value || '';
            }
        });

        // Get numeric values
        Object.keys(this.deploymentData.parameters).forEach(param => {
            const element = document.getElementById(param);
            if (element) {
                values[param] = parseFloat(element.value) || this.deploymentData.parameters[param].default;
            }
        });
        
        return values;
    }

    calculateDeploymentOptimization(values) {
        // Resource Adequacy Calculation
        const personnelAdequacy = values.availablePersonnel / values.personnelRequired;
        const equipmentAdequacy = values.availableEquipment / values.equipmentUnits;
        const vehicleAdequacy = values.availableVehicles / values.vehiclesRequired;
        
        const avgResourceAdequacy = (personnelAdequacy + equipmentAdequacy + vehicleAdequacy) / 3;

        // Mission Complexity Score (0-100)
        const threatMultiplier = {Low: 1, Medium: 1.3, High: 1.6, Critical: 2.0};
        const terrainMultiplier = {Urban: 1.2, Rural: 1.0, Mountain: 1.5, Desert: 1.6, Forest: 1.3};
        const weatherMultiplier = {Clear: 1.0, Rainy: 1.2, Snowy: 1.4, Extreme: 1.8};
        
        const complexityScore = (
            (threatMultiplier[values.threatLevel] || 1) * 25 +
            (terrainMultiplier[values.terrainType] || 1) * 20 +
            (weatherMultiplier[values.weatherCondition] || 1) * 15 +
            (10 - values.accessibilityScore) * 5 +
            (10 - values.communicationQuality) * 5 +
            (values.distanceKm / 500) * 30
        );

        // Strategic Favorability (0-100)
        const strategicScore = (
            values.infrastructureScore * 10 +
            values.politicalStability * 8 +
            values.intelligenceLevel * 7 +
            Math.min(100, (1000 - values.populationDensity) / 10)
        ) * 0.3;

        // Success Score Calculation (0-100)
        let successScore = Math.max(0, Math.min(100, 
            60 + // Base score
            (avgResourceAdequacy - 1) * 20 + // Resource bonus/penalty
            strategicScore * 0.3 - // Strategic factors
            Math.min(40, complexityScore * 0.4) // Complexity penalty
        ));

        // Risk Score Calculation (0-100)
        let riskScore = Math.max(0, Math.min(100,
            complexityScore * 0.6 +
            (2 - avgResourceAdequacy) * 15 +
            (10 - strategicScore * 0.1) * 2
        ));

        // Cost Estimation
        const baseCostPerDay = values.personnelRequired * 200 + values.equipmentUnits * 100 + values.vehiclesRequired * 500;
        const logisticsCost = values.supplyTons * 1000 + values.distanceKm * 50;
        const complexityMultiplier = 1 + (complexityScore / 200);
        const estimatedCost = (baseCostPerDay * values.durationDays + logisticsCost) * complexityMultiplier;

        // Deployment Status
        let deploymentStatus = 'approved';
        let efficiencyCategory = 'High Efficiency';
        let confidence = 85;

        if (avgResourceAdequacy < 0.8 || riskScore > 70) {
            deploymentStatus = 'not-recommended';
            efficiencyCategory = 'High Risk';
            confidence = Math.max(30, 60 - riskScore * 0.5);
        } else if (avgResourceAdequacy < 1.0 || riskScore > 50 || successScore < 60) {
            deploymentStatus = 'conditional';
            efficiencyCategory = 'Medium Efficiency';
            confidence = Math.max(50, 80 - riskScore * 0.3);
        } else {
            confidence = Math.min(95, 70 + successScore * 0.3);
        }

        return {
            deploymentStatus,
            efficiencyCategory,
            confidence: Math.round(confidence),
            successScore: Math.round(successScore),
            riskScore: Math.round(riskScore),
            estimatedCost: Math.round(estimatedCost),
            resourceAdequacy: {
                personnel: personnelAdequacy,
                equipment: equipmentAdequacy,
                vehicles: vehicleAdequacy,
                average: avgResourceAdequacy
            },
            complexityScore: Math.round(complexityScore),
            strategicScore: Math.round(strategicScore)
        };
    }

    generateRecommendations(values, analysis) {
        const recommendations = [];

        // Critical resource shortages
        if (analysis.resourceAdequacy.personnel < 0.9) {
            recommendations.push({
                priority: 'critical',
                title: 'Personnel Shortage',
                description: `Current personnel allocation is ${(analysis.resourceAdequacy.personnel * 100).toFixed(0)}% of required. Increase available personnel or reduce mission scope.`,
                icon: 'fas fa-users'
            });
        }

        if (analysis.resourceAdequacy.equipment < 0.9) {
            recommendations.push({
                priority: 'critical',
                title: 'Equipment Shortage',
                description: `Equipment availability is ${(analysis.resourceAdequacy.equipment * 100).toFixed(0)}% of required. Secure additional equipment or modify equipment requirements.`,
                icon: 'fas fa-tools'
            });
        }

        // Risk-based recommendations
        if (analysis.riskScore > 70) {
            recommendations.push({
                priority: 'critical',
                title: 'High Risk Assessment',
                description: 'Mission classified as high risk. Consider additional security measures, increased intelligence gathering, and contingency planning.',
                icon: 'fas fa-exclamation-triangle'
            });
        }

        // Weather and terrain considerations
        if (values.weatherCondition === 'Extreme') {
            recommendations.push({
                priority: 'important',
                title: 'Extreme Weather Preparation',
                description: 'Extreme weather conditions detected. Ensure specialized equipment, extended supply reserves, and weather contingency protocols.',
                icon: 'fas fa-cloud-bolt'
            });
        }

        if (values.terrainType === 'Mountain' || values.terrainType === 'Desert') {
            recommendations.push({
                priority: 'important',
                title: 'Specialized Terrain Training',
                description: `${values.terrainType} terrain requires specialized equipment and training. Ensure personnel are adequately prepared for terrain challenges.`,
                icon: 'fas fa-mountain'
            });
        }

        // Communication and accessibility
        if (values.communicationQuality < 6) {
            recommendations.push({
                priority: 'important',
                title: 'Communication Enhancement',
                description: 'Poor communication infrastructure detected. Deploy additional communication equipment and establish backup communication protocols.',
                icon: 'fas fa-satellite-dish'
            });
        }

        if (values.accessibilityScore < 5) {
            recommendations.push({
                priority: 'important',
                title: 'Accessibility Challenges',
                description: 'Limited accessibility may impact deployment and resupply. Plan alternative routes and transportation methods.',
                icon: 'fas fa-route'
            });
        }

        // Strategic recommendations
        if (values.politicalStability < 5) {
            recommendations.push({
                priority: 'important',
                title: 'Political Instability',
                description: 'Low political stability requires enhanced diplomatic coordination and flexible withdrawal plans.',
                icon: 'fas fa-balance-scale'
            });
        }

        // Budget recommendations
        if (analysis.estimatedCost > values.budgetAllocated) {
            recommendations.push({
                priority: 'critical',
                title: 'Budget Overrun',
                description: `Estimated cost ($${(analysis.estimatedCost).toLocaleString()}) exceeds allocated budget. Reduce scope or secure additional funding.`,
                icon: 'fas fa-dollar-sign'
            });
        }

        // Duration-based recommendations
        if (values.durationDays > 180) {
            recommendations.push({
                priority: 'advisory',
                title: 'Extended Mission Duration',
                description: 'Long-term mission requires rotation planning, sustained logistics, and morale maintenance programs.',
                icon: 'fas fa-calendar-alt'
            });
        }

        // Positive recommendations
        if (analysis.successScore > 80 && analysis.riskScore < 30) {
            recommendations.push({
                priority: 'advisory',
                title: 'Optimal Deployment Conditions',
                description: 'Mission parameters indicate high probability of success. Maintain current resource allocation and proceed with confidence.',
                icon: 'fas fa-check-circle'
            });
        }

        // Intelligence recommendations
        if (values.intelligenceLevel < 6 && values.threatLevel !== 'Low') {
            recommendations.push({
                priority: 'important',
                title: 'Intelligence Enhancement',
                description: 'Limited intelligence in threat environment. Increase reconnaissance and intelligence gathering capabilities.',
                icon: 'fas fa-search'
            });
        }

        return recommendations.slice(0, 8); // Limit to 8 recommendations
    }

    updateAnalysis() {
        const values = this.getCurrentValues();
        const analysis = this.calculateDeploymentOptimization(values);
        const recommendations = this.generateRecommendations(values, analysis);

        // Update deployment status
        this.updateDeploymentStatus(analysis);
        
        // Update success score gauge
        this.updateSuccessGauge(analysis.successScore);
        
        // Update risk assessment
        this.updateRiskAssessment(analysis, values);
        
        // Update cost analysis
        this.updateCostAnalysis(analysis, values);
        
        // Update resource adequacy
        this.updateResourceAdequacy(analysis, values);
        
        // Update allocation recommendations
        this.updateAllocationRecommendations(values);
        
        // Update timeline
        this.updateTimeline(values);
        
        // Update recommendations
        this.updateRecommendations(recommendations);
        
        // Update readiness dashboard
        this.updateReadinessDashboard(analysis, values);
        
        // Update charts
        this.updateCharts(values, analysis);
    }

    updateDeploymentStatus(analysis) {
        const statusElement = document.getElementById('deploymentStatus');
        const categoryElement = document.getElementById('efficiencyCategory');
        const confidenceElement = document.getElementById('deploymentConfidence');

        if (statusElement) {
            statusElement.textContent = analysis.deploymentStatus === 'approved' ? 'APPROVED' : 
                                      analysis.deploymentStatus === 'conditional' ? 'CONDITIONAL' : 'NOT RECOMMENDED';
            statusElement.className = `status-badge ${analysis.deploymentStatus}`;
        }

        if (categoryElement) {
            categoryElement.textContent = analysis.efficiencyCategory;
        }

        if (confidenceElement) {
            confidenceElement.textContent = `${analysis.confidence}%`;
        }
    }

    updateSuccessGauge(successScore) {
        const gaugeElement = document.getElementById('successGaugeFill');
        const scoreElement = document.getElementById('successScore');

        if (gaugeElement) {
            const rotation = (successScore / 100) * 270 - 135; // 270 degree range, starting at -135
            gaugeElement.style.transform = `rotate(${rotation}deg)`;
        }

        if (scoreElement) {
            scoreElement.textContent = successScore;
        }
    }

    updateRiskAssessment(analysis, values) {
        const levelElement = document.getElementById('riskLevel');
        const scoreElement = document.getElementById('riskScore');
        const indicatorsElement = document.getElementById('riskIndicators');

        if (levelElement) {
            let level = 'LOW';
            let className = 'low';
            
            if (analysis.riskScore > 70) {
                level = 'CRITICAL';
                className = 'critical';
            } else if (analysis.riskScore > 50) {
                level = 'HIGH';
                className = 'high';
            } else if (analysis.riskScore > 30) {
                level = 'MEDIUM';
                className = 'medium';
            }

            levelElement.textContent = level;
            levelElement.className = `risk-level ${className}`;
        }

        if (scoreElement) {
            scoreElement.textContent = `${analysis.riskScore}%`;
        }

        if (indicatorsElement) {
            const threatIcon = values.threatLevel === 'Critical' ? '🔴' : values.threatLevel === 'High' ? '🟠' : values.threatLevel === 'Medium' ? '🟡' : '🟢';
            const weatherIcon = values.weatherCondition === 'Extreme' ? '⚠️' : '✅';
            const terrainIcon = ['Mountain', 'Desert'].includes(values.terrainType) ? '⚠️' : '✅';

            indicatorsElement.innerHTML = `
                <div class="risk-factor">Threat Level: ${threatIcon} ${values.threatLevel}</div>
                <div class="risk-factor">Weather: ${weatherIcon} ${values.weatherCondition}</div>
                <div class="risk-factor">Terrain: ${terrainIcon} ${values.terrainType}</div>
            `;
        }
    }

    updateCostAnalysis(analysis, values) {
        const costElement = document.getElementById('estimatedCost');
        const budgetElement = document.getElementById('budgetStatus');
        const efficiencyElement = document.getElementById('costEfficiency');

        if (costElement) {
            costElement.textContent = `$${analysis.estimatedCost.toLocaleString()}`;
        }

        if (budgetElement) {
            const isAdequate = analysis.estimatedCost <= values.budgetAllocated;
            budgetElement.textContent = isAdequate ? '✅ Adequate' : '❌ Insufficient';
            budgetElement.className = isAdequate ? 'budget-adequate' : 'budget-insufficient';
        }

        if (efficiencyElement) {
            const efficiency = values.budgetAllocated / analysis.estimatedCost;
            const efficiencyText = efficiency > 1.5 ? 'Highly Cost Efficient' : 
                                 efficiency > 1.2 ? 'Cost Efficient' : 
                                 efficiency > 1.0 ? 'Budget Adequate' : 'Over Budget';
            efficiencyElement.textContent = efficiencyText;
        }
    }

    updateResourceAdequacy(analysis, values) {
        const indicatorsElement = document.getElementById('adequacyIndicators');
        
        if (indicatorsElement) {
            const personnel = Math.min(150, analysis.resourceAdequacy.personnel * 100);
            const equipment = Math.min(150, analysis.resourceAdequacy.equipment * 100);
            const vehicles = Math.min(150, analysis.resourceAdequacy.vehicles * 100);

            indicatorsElement.innerHTML = `
                <div class="adequacy-item">
                    <span class="resource-name">Personnel:</span>
                    <div class="adequacy-bar">
                        <div class="adequacy-fill personnel-fill" style="width: ${Math.min(100, personnel)}%"></div>
                    </div>
                    <span class="adequacy-ratio">${Math.round(personnel)}%</span>
                </div>
                <div class="adequacy-item">
                    <span class="resource-name">Equipment:</span>
                    <div class="adequacy-bar">
                        <div class="adequacy-fill equipment-fill" style="width: ${Math.min(100, equipment)}%"></div>
                    </div>
                    <span class="adequacy-ratio">${Math.round(equipment)}%</span>
                </div>
                <div class="adequacy-item">
                    <span class="resource-name">Vehicles:</span>
                    <div class="adequacy-bar">
                        <div class="adequacy-fill vehicles-fill" style="width: ${Math.min(100, vehicles)}%"></div>
                    </div>
                    <span class="adequacy-ratio">${Math.round(vehicles)}%</span>
                </div>
            `;
        }
    }

    updateAllocationRecommendations(values) {
        const recommendationsElement = document.getElementById('allocationRecommendations');
        
        if (recommendationsElement) {
            recommendationsElement.innerHTML = `
                <div class="allocation-item">
                    <span class="allocation-label">Personnel Allocation:</span>
                    <span class="allocation-value">${values.personnelRequired} / ${values.availablePersonnel} available</span>
                </div>
                <div class="allocation-item">
                    <span class="allocation-label">Equipment Deployment:</span>
                    <span class="allocation-value">${values.equipmentUnits} / ${values.availableEquipment} available</span>
                </div>
                <div class="allocation-item">
                    <span class="allocation-label">Vehicle Assignment:</span>
                    <span class="allocation-value">${values.vehiclesRequired} / ${values.availableVehicles} available</span>
                </div>
                <div class="allocation-item">
                    <span class="allocation-label">Supply Requirements:</span>
                    <span class="allocation-value">${values.supplyTons} tons</span>
                </div>
            `;
        }
    }

    updateTimeline(values) {
        const operationElement = document.getElementById('operationDuration');
        const totalElement = document.getElementById('totalTimeline');

        if (operationElement) {
            operationElement.textContent = `${values.durationDays} days`;
        }

        if (totalElement) {
            const totalDays = values.durationDays + 5; // 2-3 deployment + 1-2 withdrawal
            totalElement.textContent = `${totalDays - 1}-${totalDays + 1} days`;
        }
    }

    updateRecommendations(recommendations) {
        const listElement = document.getElementById('recommendationsList');
        
        if (listElement) {
            listElement.innerHTML = recommendations.map(rec => `
                <div class="recommendation-item ${rec.priority}">
                    <div class="recommendation-icon">
                        <i class="${rec.icon}"></i>
                    </div>
                    <div class="recommendation-content">
                        <h4>${rec.title}</h4>
                        <p>${rec.description}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    updateReadinessDashboard(analysis, values) {
        // Calculate readiness percentages based on various factors
        const personnelReadiness = Math.min(100, analysis.resourceAdequacy.personnel * 80 + 15);
        const equipmentReadiness = Math.min(100, analysis.resourceAdequacy.equipment * 75 + 15);
        const logisticsReadiness = Math.max(60, 100 - (values.distanceKm / 500 * 20) - (values.durationDays / 365 * 20));
        const communicationReadiness = values.communicationQuality * 10;

        // Update the display
        const dashboard = document.getElementById('readinessDashboard');
        if (dashboard) {
            dashboard.innerHTML = `
                <div class="readiness-indicator">
                    <div class="readiness-label">Personnel Readiness</div>
                    <div class="readiness-bar">
                        <div class="readiness-fill personnel-readiness" style="width: ${Math.round(personnelReadiness)}%"></div>
                    </div>
                    <div class="readiness-value">${Math.round(personnelReadiness)}%</div>
                </div>
                <div class="readiness-indicator">
                    <div class="readiness-label">Equipment Readiness</div>
                    <div class="readiness-bar">
                        <div class="readiness-fill equipment-readiness" style="width: ${Math.round(equipmentReadiness)}%"></div>
                    </div>
                    <div class="readiness-value">${Math.round(equipmentReadiness)}%</div>
                </div>
                <div class="readiness-indicator">
                    <div class="readiness-label">Logistic Readiness</div>
                    <div class="readiness-bar">
                        <div class="readiness-fill logistics-readiness" style="width: ${Math.round(logisticsReadiness)}%"></div>
                    </div>
                    <div class="readiness-value">${Math.round(logisticsReadiness)}%</div>
                </div>
                <div class="readiness-indicator">
                    <div class="readiness-label">Communication Readiness</div>
                    <div class="readiness-bar">
                        <div class="readiness-fill communication-readiness" style="width: ${Math.round(communicationReadiness)}%"></div>
                    </div>
                    <div class="readiness-value">${Math.round(communicationReadiness)}%</div>
                </div>
            `;
        }
    }

    initializeCharts() {
        try {
            // Resource Allocation Pie Chart
            const allocationCtx = document.getElementById('allocationChart');
            if (allocationCtx && !this.charts.allocation) {
                this.charts.allocation = new Chart(allocationCtx, {
                    type: 'pie',
                    data: {
                        labels: ['Personnel', 'Equipment', 'Vehicles', 'Supplies'],
                        datasets: [{
                            data: [40, 30, 20, 10],
                            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    color: '#f5f5f5'
                                }
                            }
                        }
                    }
                });
            }

            // Risk vs Success Scatter Plot
            const riskSuccessCtx = document.getElementById('riskSuccessChart');
            if (riskSuccessCtx && !this.charts.riskSuccess) {
                this.charts.riskSuccess = new Chart(riskSuccessCtx, {
                    type: 'scatter',
                    data: {
                        datasets: [{
                            label: 'Current Mission',
                            data: [{x: 32, y: 78}],
                            backgroundColor: '#1FB8CD',
                            pointRadius: 8
                        }, {
                            label: 'Historical Missions',
                            data: [
                                {x: 25, y: 85}, {x: 45, y: 65}, {x: 60, y: 45}, 
                                {x: 30, y: 75}, {x: 40, y: 70}, {x: 55, y: 50}
                            ],
                            backgroundColor: '#FFC185',
                            pointRadius: 5
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        scales: {
                            x: {
                                title: {
                                    display: true,
                                    text: 'Risk Score (%)',
                                    color: '#f5f5f5'
                                },
                                ticks: {
                                    color: '#f5f5f5'
                                }
                            },
                            y: {
                                title: {
                                    display: true,
                                    text: 'Success Score (%)',
                                    color: '#f5f5f5'
                                },
                                ticks: {
                                    color: '#f5f5f5'
                                }
                            }
                        },
                        plugins: {
                            legend: {
                                labels: {
                                    color: '#f5f5f5'
                                }
                            }
                        }
                    }
                });
            }

            // Cost Trend Line Chart
            const costTrendCtx = document.getElementById('costTrendChart');
            if (costTrendCtx && !this.charts.costTrend) {
                this.charts.costTrend = new Chart(costTrendCtx, {
                    type: 'line',
                    data: {
                        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Total'],
                        datasets: [{
                            label: 'Projected Costs',
                            data: [150000, 300000, 450000, 600000, 850000],
                            borderColor: '#1FB8CD',
                            backgroundColor: 'rgba(31, 184, 198, 0.1)',
                            tension: 0.4
                        }, {
                            label: 'Budget Allocation',
                            data: [200000, 400000, 600000, 800000, 1000000],
                            borderColor: '#32CD32',
                            backgroundColor: 'rgba(50, 205, 50, 0.1)',
                            borderDash: [5, 5],
                            tension: 0.4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        scales: {
                            x: {
                                ticks: {
                                    color: '#f5f5f5'
                                }
                            },
                            y: {
                                ticks: {
                                    color: '#f5f5f5',
                                    callback: function(value) {
                                        return '$' + (value / 1000) + 'k';
                                    }
                                }
                            }
                        },
                        plugins: {
                            legend: {
                                labels: {
                                    color: '#f5f5f5'
                                }
                            }
                        }
                    }
                });
            }
        } catch (error) {
            console.error('Chart initialization error:', error);
        }
    }

    updateCharts(values, analysis) {
        try {
            // Update allocation chart
            if (this.charts.allocation) {
                const total = values.personnelRequired + values.equipmentUnits + values.vehiclesRequired + values.supplyTons;
                this.charts.allocation.data.datasets[0].data = [
                    (values.personnelRequired / total * 100).toFixed(1),
                    (values.equipmentUnits / total * 100).toFixed(1),
                    (values.vehiclesRequired / total * 100).toFixed(1),
                    (values.supplyTons / total * 100).toFixed(1)
                ];
                this.charts.allocation.update('none');
            }

            // Update risk vs success chart
            if (this.charts.riskSuccess) {
                this.charts.riskSuccess.data.datasets[0].data = [{
                    x: analysis.riskScore,
                    y: analysis.successScore
                }];
                this.charts.riskSuccess.update('none');
            }

            // Update cost trend chart
            if (this.charts.costTrend) {
                const weeklyBudget = values.budgetAllocated / 4;
                const weeklyCost = analysis.estimatedCost / 4;
                
                this.charts.costTrend.data.datasets[0].data = [
                    weeklyCost, weeklyCost * 2, weeklyCost * 3, weeklyCost * 4, analysis.estimatedCost
                ];
                this.charts.costTrend.data.datasets[1].data = [
                    weeklyBudget, weeklyBudget * 2, weeklyBudget * 3, weeklyBudget * 4, values.budgetAllocated
                ];
                this.charts.costTrend.update('none');
            }
        } catch (error) {
            console.error('Chart update error:', error);
        }
    }

    setupNavigation() {
        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Active navigation highlighting
        const throttledScroll = this.throttle(() => {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-links a');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }, 100);

        window.addEventListener('scroll', throttledScroll);
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    setupExport() {
        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                try {
                    const values = this.getCurrentValues();
                    const analysis = this.calculateDeploymentOptimization(values);
                    const recommendations = this.generateRecommendations(values, analysis);
                    
                    const exportData = {
                        timestamp: new Date().toLocaleString(),
                        missionParameters: values,
                        deploymentAnalysis: {
                            status: analysis.deploymentStatus,
                            successScore: analysis.successScore,
                            riskScore: analysis.riskScore,
                            estimatedCost: analysis.estimatedCost,
                            confidence: analysis.confidence,
                            resourceAdequacy: analysis.resourceAdequacy
                        },
                        recommendations: recommendations.map(rec => ({
                            priority: rec.priority,
                            title: rec.title,
                            description: rec.description
                        })),
                        timeline: {
                            deploymentPhase: '2-3 days',
                            operationPhase: `${values.durationDays} days`,
                            withdrawalPhase: '1-2 days',
                            total: `${values.durationDays + 3}-${values.durationDays + 5} days`
                        }
                    };

                    const dataStr = JSON.stringify(exportData, null, 2);
                    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
                    
                    const exportFileDefaultName = `deployment_plan_${new Date().toISOString().split('T')[0]}.json`;
                    
                    const linkElement = document.createElement('a');
                    linkElement.setAttribute('href', dataUri);
                    linkElement.setAttribute('download', exportFileDefaultName);
                    linkElement.click();

                    this.showNotification('Deployment plan exported successfully!', 'success');
                } catch (error) {
                    console.error('Export failed:', error);
                    this.showNotification('Export failed. Please try again.', 'error');
                }
            });
        }
    }

    showNotification(message, type = 'info') {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        notification.style.cssText = `
            position: fixed; top: 20px; right: 20px; background: var(--color-slate-900); 
            border: 1px solid var(--color-teal-300); border-radius: var(--radius-base); 
            box-shadow: var(--shadow-lg); padding: var(--space-16); max-width: 400px; 
            z-index: 1000; transform: translateX(100%); transition: transform 0.3s ease;
            color: var(--color-gray-200);
        `;

        if (type === 'success') {
            notification.style.borderLeft = '4px solid var(--color-teal-300)';
        } else if (type === 'error') {
            notification.style.borderLeft = '4px solid var(--color-red-400)';
        }

        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 5000);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        });
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new MilitaryDeploymentOptimizer();
});

// Add notification styles
const style = document.createElement('style');
style.textContent = `
    .notification-content { 
        display: flex; align-items: center; justify-content: space-between; gap: var(--space-12); 
    }
    .notification-close { 
        background: none; border: none; font-size: 1.2rem; cursor: pointer; 
        color: var(--color-gray-300); padding: 0; width: 20px; height: 20px; 
        display: flex; align-items: center; justify-content: center; 
    }
    .notification-close:hover { color: var(--color-gray-200); }
    .notification-message { font-size: var(--font-size-sm); color: var(--color-gray-200); }
`;
document.head.appendChild(style);