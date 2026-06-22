/**
 * Utility functions for parsing three-address code, calculating variable liveness,
 * and simulating register allocation step-by-step with spilling.
 */

// Helper to determine if a token is a variable (starts with a letter, alphanumeric + underscores)
export function isVariable(token) {
  if (!token) return false;
  return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(token.trim());
}

// Parses intermediate code line by line
export function parseInstructions(codeString) {
  if (!codeString) return [];
  
  const lines = codeString.split('\n');
  const instructions = [];
  let idCounter = 1;

  for (let line of lines) {
    line = line.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) {
      continue; // Skip empty lines and comments
    }

    // Try to match target = op1 op op2
    // e.g. A = B + C, D = A + E, F = D, A = 5
    const parts = line.split('=');
    if (parts.length === 2) {
      const target = parts[0].trim();
      const rhs = parts[1].trim();

      // Find operators: +, -, *, /, &, |, ^
      const opRegex = /([\+\-\*\/&\|\^])/;
      const opMatch = rhs.split(opRegex);

      if (opMatch.length >= 3) {
        instructions.push({
          id: idCounter++,
          target,
          op1: opMatch[0].trim(),
          op: opMatch[1].trim(),
          op2: opMatch.slice(2).join('').trim(),
          originalText: line
        });
      } else {
        // Simple assignment like A = B or A = 5
        instructions.push({
          id: idCounter++,
          target,
          op1: rhs,
          op: null,
          op2: null,
          originalText: line
        });
      }
    } else {
      // Expression without assignment or malformed line
      instructions.push({
        id: idCounter++,
        target: null,
        op1: line,
        op: null,
        op2: null,
        originalText: line
      });
    }
  }

  return instructions;
}

// Computes liveness intervals [startInstructionIndex, endInstructionIndex] for each variable
export function computeLiveness(instructions) {
  const liveness = {};

  instructions.forEach((inst, index) => {
    const uses = [];
    if (isVariable(inst.op1)) uses.push(inst.op1);
    if (isVariable(inst.op2)) uses.push(inst.op2);

    // If variables are used, update their last use
    uses.forEach(v => {
      if (!liveness[v]) {
        // If used before defined, it is an input variable
        liveness[v] = { start: -1, end: index, isInput: true };
      } else {
        liveness[v].end = index;
      }
    });

    // If target is defined, set its start index
    if (inst.target && isVariable(inst.target)) {
      if (!liveness[inst.target]) {
        liveness[inst.target] = { start: index, end: index, isInput: false };
      } else {
        // Redefined variable
        liveness[inst.target].end = index;
      }
    }
  });

  // Clean up start index for inputs to be 0
  Object.keys(liveness).forEach(v => {
    if (liveness[v].start === -1) {
      liveness[v].start = 0;
    }
  });

  return liveness;
}

/**
 * Runs the complete register allocation simulation.
 * Returns a list of all micro-steps (states and logs) for interactive playback.
 */
export function simulateAllocation(instructions, numRegisters) {
  const liveness = computeLiveness(instructions);
  
  // Simulation State
  let registers = Array(numRegisters).fill(null);
  let memory = {}; // variable name -> memory location (e.g., M1, M2)
  let spillCount = 0;
  let memoryCounter = 1;
  
  const steps = [];
  
  // Helper to record a state snapshot
  function recordStep(logMessage, type, activeInstructionIndex, highlightedElements = {}) {
    steps.push({
      log: logMessage,
      type: type, // 'info', 'load', 'spill', 'execute', 'free', 'assign'
      instructionIndex: activeInstructionIndex,
      registers: [...registers],
      memory: { ...memory },
      spillCount,
      highlightedElements // e.g. { registerId: 0, memoryId: 'M1', type: 'spill-source' }
    });
  }

  // Initial step
  recordStep("Starting simulator engine. Available registers: " + numRegisters, "info", -1);

  instructions.forEach((inst, index) => {
    recordStep(`Step ${index + 1}: Executing "${inst.originalText}"`, "info", index);

    const operands = [];
    if (isVariable(inst.op1)) operands.push(inst.op1);
    if (isVariable(inst.op2)) operands.push(inst.op2);

    // Keep track of what we load in this instruction so we don't spill them mid-instruction
    const activeOperands = [...operands];
    if (inst.target && isVariable(inst.target)) {
      activeOperands.push(inst.target);
    }

    // 1. Ensure operands are in registers
    operands.forEach(op => {
      const regIndex = registers.indexOf(op);
      if (regIndex !== -1) {
        // Already in register
        recordStep(`Operand "${op}" is already in R${regIndex + 1}`, "info", index, { regIndex });
        return;
      }

      // Not in register, must load it
      let targetReg = registers.indexOf(null);

      if (targetReg === -1) {
        // Spilling required: pick victim with furthest next use
        let furthestUseIndex = -1;
        let victimReg = -1;

        registers.forEach((regVar, rIdx) => {
          if (!regVar) return;
          // Avoid spilling other operands that are active in this instruction
          if (activeOperands.includes(regVar)) return;

          // Find next use of regVar after the current instruction
          let nextUse = Infinity;
          for (let i = index; i < instructions.length; i++) {
            const checkInst = instructions[i];
            const isUsed = (isVariable(checkInst.op1) && checkInst.op1 === regVar) ||
                           (isVariable(checkInst.op2) && checkInst.op2 === regVar);
            if (isUsed) {
              nextUse = i;
              break;
            }
          }

          if (nextUse > furthestUseIndex) {
            furthestUseIndex = nextUse;
            victimReg = rIdx;
          }
        });

        // In case all registers were excluded (unlikely but possible if numRegisters < operands needed)
        if (victimReg === -1) {
          // Just pick the first register not current operand
          for (let rIdx = 0; rIdx < registers.length; rIdx++) {
            if (registers[rIdx] !== op) {
              victimReg = rIdx;
              break;
            }
          }
        }

        const victimVar = registers[victimReg];
        
        // Spill victimVar to memory
        if (!memory[victimVar]) {
          memory[victimVar] = `M${memoryCounter++}`;
        }
        const memLoc = memory[victimVar];
        spillCount++;

        registers[victimReg] = null;
        recordStep(
          `Spilled "${victimVar}" from R${victimReg + 1} to Memory [${memLoc}] (registers full)`,
          "spill",
          index,
          { regIndex: victimReg, memLoc, varName: victimVar }
        );
        
        targetReg = victimReg;
      }

      // Load op into targetReg
      registers[targetReg] = op;
      const isFromMemory = !!memory[op];
      const source = isFromMemory ? `Memory [${memory[op]}]` : "temporary scope";

      recordStep(
        `Loaded "${op}" into R${targetReg + 1} from ${source}`,
        "load",
        index,
        { regIndex: targetReg, varName: op, isFromMemory }
      );
    });

    // 2. Perform operation (simulation representation)
    recordStep(`Computed operation: ${inst.originalText}`, "execute", index);

    // 3. Post-op operands liveness check (free registers if operands are dead)
    operands.forEach(op => {
      const regIndex = registers.indexOf(op);
      if (regIndex !== -1) {
        const range = liveness[op];
        if (range && range.end <= index) {
          registers[regIndex] = null;
          recordStep(
            `Variable "${op}" is no longer live. Freed R${regIndex + 1}`,
            "free",
            index,
            { regIndex, varName: op }
          );
        }
      }
    });

    // 4. Allocate register for target variable
    if (inst.target && isVariable(inst.target)) {
      const targetVar = inst.target;
      let targetReg = registers.indexOf(targetVar);

      if (targetReg === -1) {
        // Not in register, allocate one
        targetReg = registers.indexOf(null);

        if (targetReg === -1) {
          // Spilling required
          let furthestUseIndex = -1;
          let victimReg = -1;

          registers.forEach((regVar, rIdx) => {
            if (!regVar) return;
            if (activeOperands.includes(regVar) && regVar !== targetVar) return;

            let nextUse = Infinity;
            for (let i = index + 1; i < instructions.length; i++) {
              const checkInst = instructions[i];
              const isUsed = (isVariable(checkInst.op1) && checkInst.op1 === regVar) ||
                             (isVariable(checkInst.op2) && checkInst.op2 === regVar);
              if (isUsed) {
                nextUse = i;
                break;
              }
            }

            if (nextUse > furthestUseIndex) {
              furthestUseIndex = nextUse;
              victimReg = rIdx;
            }
          });

          if (victimReg === -1) {
            victimReg = 0; // fallback
          }

          const victimVar = registers[victimReg];
          if (!memory[victimVar]) {
            memory[victimVar] = `M${memoryCounter++}`;
          }
          const memLoc = memory[victimVar];
          spillCount++;

          registers[victimReg] = null;
          recordStep(
            `Spilled "${victimVar}" from R${victimReg + 1} to Memory [${memLoc}] (registers full)`,
            "spill",
            index,
            { regIndex: victimReg, memLoc, varName: victimVar }
          );

          targetReg = victimReg;
        }

        registers[targetReg] = targetVar;
        recordStep(
          `Allocated "${targetVar}" to R${targetReg + 1}`,
          "assign",
          index,
          { regIndex: targetReg, varName: targetVar }
        );
      } else {
        recordStep(
          `Re-assigned "${targetVar}" to R${targetReg + 1}`,
          "assign",
          index,
          { regIndex: targetReg, varName: targetVar }
        );
      }

      // Check if target dies immediately
      const range = liveness[targetVar];
      if (range && range.end <= index) {
        registers[targetReg] = null;
        recordStep(
          `Variable "${targetVar}" dies immediately. Freed R${targetReg + 1}`,
          "free",
          index,
          { regIndex: targetReg, varName: targetVar }
        );
      }
    }
  });

  // Final cleanup step
  registers.forEach((regVar, rIdx) => {
    if (regVar) {
      registers[rIdx] = null;
      recordStep(`Simulation complete. Freed R${rIdx + 1} (contains "${regVar}")`, "free", instructions.length - 1, { regIndex: rIdx, varName: regVar });
    }
  });

  recordStep("Simulation finished successfully.", "info", instructions.length - 1);

  return {
    steps,
    liveness,
    finalRegisters: registers,
    finalMemory: memory,
    spillCount
  };
}
