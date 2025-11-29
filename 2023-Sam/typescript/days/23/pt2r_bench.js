const traverse = (length, pos) => {
  const pathSet = new Uint8Array(36).fill(1);
  let bestEndPath = 0;
  const traverse = (length, pos) => {
    switch (pos) {
      case 0: {
        if (pathSet[4]) {
          pathSet[4] = 0;
          traverse(length + 71, 4);
          pathSet[4] = 1;
        }
        break;
      }
      case 1: {
        if (pathSet[9]) {
          pathSet[9] = 0;
          traverse(length + 258, 9);
          pathSet[9] = 1;
        }
        if (pathSet[2]) {
          pathSet[2] = 0;
          traverse(length + 156, 2);
          pathSet[2] = 1;
        }
        if (pathSet[4]) {
          pathSet[4] = 0;
          traverse(length + 160, 4);
          pathSet[4] = 1;
        }
        break;
      }
      case 2: {
        if (pathSet[1]) {
          pathSet[1] = 0;
          traverse(length + 156, 1);
          pathSet[1] = 1;
        }
        if (pathSet[11]) {
          pathSet[11] = 0;
          traverse(length + 238, 11);
          pathSet[11] = 1;
        }
        if (pathSet[3]) {
          pathSet[3] = 0;
          traverse(length + 72, 3);
          pathSet[3] = 1;
        }
        break;
      }
      case 3: {
        if (pathSet[10]) {
          pathSet[10] = 0;
          traverse(length + 132, 10);
          pathSet[10] = 1;
        }
        if (pathSet[5]) {
          pathSet[5] = 0;
          traverse(length + 214, 5);
          pathSet[5] = 1;
        }
        if (pathSet[2]) {
          pathSet[2] = 0;
          traverse(length + 72, 2);
          pathSet[2] = 1;
        }
        break;
      }
      case 4: {
        if (pathSet[0]) {
          pathSet[0] = 0;
          traverse(length + 71, 0);
          pathSet[0] = 1;
        }
        if (pathSet[7]) {
          pathSet[7] = 0;
          traverse(length + 176, 7);
          pathSet[7] = 1;
        }
        if (pathSet[1]) {
          pathSet[1] = 0;
          traverse(length + 160, 1);
          pathSet[1] = 1;
        }
        break;
      }
      case 5: {
        if (pathSet[3]) {
          pathSet[3] = 0;
          traverse(length + 214, 3);
          pathSet[3] = 1;
        }
        if (pathSet[8]) {
          pathSet[8] = 0;
          traverse(length + 38, 8);
          pathSet[8] = 1;
        }
        if (pathSet[6]) {
          pathSet[6] = 0;
          traverse(length + 424, 6);
          pathSet[6] = 1;
        }
        break;
      }
      case 6: {
        if (pathSet[14]) {
          pathSet[14] = 0;
          traverse(length + 256, 14);
          pathSet[14] = 1;
        }
        if (pathSet[8]) {
          pathSet[8] = 0;
          traverse(length + 182, 8);
          pathSet[8] = 1;
        }
        if (pathSet[5]) {
          pathSet[5] = 0;
          traverse(length + 424, 5);
          pathSet[5] = 1;
        }
        break;
      }
      case 7: {
        if (pathSet[4]) {
          pathSet[4] = 0;
          traverse(length + 176, 4);
          pathSet[4] = 1;
        }
        if (pathSet[13]) {
          pathSet[13] = 0;
          traverse(length + 172, 13);
          pathSet[13] = 1;
        }
        if (pathSet[9]) {
          pathSet[9] = 0;
          traverse(length + 198, 9);
          pathSet[9] = 1;
        }
        break;
      }
      case 8: {
        if (pathSet[5]) {
          pathSet[5] = 0;
          traverse(length + 38, 5);
          pathSet[5] = 1;
        }
        if (pathSet[15]) {
          pathSet[15] = 0;
          traverse(length + 214, 15);
          pathSet[15] = 1;
        }
        if (pathSet[6]) {
          pathSet[6] = 0;
          traverse(length + 182, 6);
          pathSet[6] = 1;
        }
        if (pathSet[10]) {
          pathSet[10] = 0;
          traverse(length + 268, 10);
          pathSet[10] = 1;
        }
        break;
      }
      case 9: {
        if (pathSet[17]) {
          pathSet[17] = 0;
          traverse(length + 96, 17);
          pathSet[17] = 1;
        }
        if (pathSet[1]) {
          pathSet[1] = 0;
          traverse(length + 258, 1);
          pathSet[1] = 1;
        }
        if (pathSet[11]) {
          pathSet[11] = 0;
          traverse(length + 188, 11);
          pathSet[11] = 1;
        }
        if (pathSet[7]) {
          pathSet[7] = 0;
          traverse(length + 198, 7);
          pathSet[7] = 1;
        }
        break;
      }
      case 10: {
        if (pathSet[16]) {
          pathSet[16] = 0;
          traverse(length + 142, 16);
          pathSet[16] = 1;
        }
        if (pathSet[3]) {
          pathSet[3] = 0;
          traverse(length + 132, 3);
          pathSet[3] = 1;
        }
        if (pathSet[8]) {
          pathSet[8] = 0;
          traverse(length + 268, 8);
          pathSet[8] = 1;
        }
        if (pathSet[11]) {
          pathSet[11] = 0;
          traverse(length + 34, 11);
          pathSet[11] = 1;
        }
        break;
      }
      case 11: {
        if (pathSet[2]) {
          pathSet[2] = 0;
          traverse(length + 238, 2);
          pathSet[2] = 1;
        }
        if (pathSet[12]) {
          pathSet[12] = 0;
          traverse(length + 82, 12);
          pathSet[12] = 1;
        }
        if (pathSet[10]) {
          pathSet[10] = 0;
          traverse(length + 34, 10);
          pathSet[10] = 1;
        }
        if (pathSet[9]) {
          pathSet[9] = 0;
          traverse(length + 188, 9);
          pathSet[9] = 1;
        }
        break;
      }
      case 12: {
        if (pathSet[11]) {
          pathSet[11] = 0;
          traverse(length + 82, 11);
          pathSet[11] = 1;
        }
        if (pathSet[23]) {
          pathSet[23] = 0;
          traverse(length + 124, 23);
          pathSet[23] = 1;
        }
        if (pathSet[16]) {
          pathSet[16] = 0;
          traverse(length + 142, 16);
          pathSet[16] = 1;
        }
        if (pathSet[17]) {
          pathSet[17] = 0;
          traverse(length + 130, 17);
          pathSet[17] = 1;
        }
        break;
      }
      case 13: {
        if (pathSet[7]) {
          pathSet[7] = 0;
          traverse(length + 172, 7);
          pathSet[7] = 1;
        }
        if (pathSet[18]) {
          pathSet[18] = 0;
          traverse(length + 174, 18);
          pathSet[18] = 1;
        }
        if (pathSet[17]) {
          pathSet[17] = 0;
          traverse(length + 170, 17);
          pathSet[17] = 1;
        }
        break;
      }
      case 14: {
        if (pathSet[21]) {
          pathSet[21] = 0;
          traverse(length + 260, 21);
          pathSet[21] = 1;
        }
        if (pathSet[6]) {
          pathSet[6] = 0;
          traverse(length + 256, 6);
          pathSet[6] = 1;
        }
        if (pathSet[15]) {
          pathSet[15] = 0;
          traverse(length + 28, 15);
          pathSet[15] = 1;
        }
        break;
      }
      case 15: {
        if (pathSet[8]) {
          pathSet[8] = 0;
          traverse(length + 214, 8);
          pathSet[8] = 1;
        }
        if (pathSet[22]) {
          pathSet[22] = 0;
          traverse(length + 120, 22);
          pathSet[22] = 1;
        }
        if (pathSet[14]) {
          pathSet[14] = 0;
          traverse(length + 28, 14);
          pathSet[14] = 1;
        }
        if (pathSet[16]) {
          pathSet[16] = 0;
          traverse(length + 124, 16);
          pathSet[16] = 1;
        }
        break;
      }
      case 16: {
        if (pathSet[20]) {
          pathSet[20] = 0;
          traverse(length + 102, 20);
          pathSet[20] = 1;
        }
        if (pathSet[10]) {
          pathSet[10] = 0;
          traverse(length + 142, 10);
          pathSet[10] = 1;
        }
        if (pathSet[15]) {
          pathSet[15] = 0;
          traverse(length + 124, 15);
          pathSet[15] = 1;
        }
        if (pathSet[12]) {
          pathSet[12] = 0;
          traverse(length + 142, 12);
          pathSet[12] = 1;
        }
        break;
      }
      case 17: {
        if (pathSet[19]) {
          pathSet[19] = 0;
          traverse(length + 36, 19);
          pathSet[19] = 1;
        }
        if (pathSet[9]) {
          pathSet[9] = 0;
          traverse(length + 96, 9);
          pathSet[9] = 1;
        }
        if (pathSet[12]) {
          pathSet[12] = 0;
          traverse(length + 130, 12);
          pathSet[12] = 1;
        }
        if (pathSet[13]) {
          pathSet[13] = 0;
          traverse(length + 170, 13);
          pathSet[13] = 1;
        }
        break;
      }
      case 18: {
        if (pathSet[13]) {
          pathSet[13] = 0;
          traverse(length + 174, 13);
          pathSet[13] = 1;
        }
        if (pathSet[24]) {
          pathSet[24] = 0;
          traverse(length + 290, 24);
          pathSet[24] = 1;
        }
        if (pathSet[19]) {
          pathSet[19] = 0;
          traverse(length + 112, 19);
          pathSet[19] = 1;
        }
        break;
      }
      case 19: {
        if (pathSet[26]) {
          pathSet[26] = 0;
          traverse(length + 142, 26);
          pathSet[26] = 1;
        }
        if (pathSet[17]) {
          pathSet[17] = 0;
          traverse(length + 36, 17);
          pathSet[17] = 1;
        }
        if (pathSet[23]) {
          pathSet[23] = 0;
          traverse(length + 158, 23);
          pathSet[23] = 1;
        }
        if (pathSet[18]) {
          pathSet[18] = 0;
          traverse(length + 112, 18);
          pathSet[18] = 1;
        }
        break;
      }
      case 20: {
        if (pathSet[25]) {
          pathSet[25] = 0;
          traverse(length + 92, 25);
          pathSet[25] = 1;
        }
        if (pathSet[16]) {
          pathSet[16] = 0;
          traverse(length + 102, 16);
          pathSet[16] = 1;
        }
        if (pathSet[22]) {
          pathSet[22] = 0;
          traverse(length + 150, 22);
          pathSet[22] = 1;
        }
        if (pathSet[23]) {
          pathSet[23] = 0;
          traverse(length + 152, 23);
          pathSet[23] = 1;
        }
        break;
      }
      case 21: {
        if (pathSet[28]) {
          pathSet[28] = 0;
          traverse(length + 272, 28);
          pathSet[28] = 1;
        }
        if (pathSet[14]) {
          pathSet[14] = 0;
          traverse(length + 260, 14);
          pathSet[14] = 1;
        }
        if (pathSet[22]) {
          pathSet[22] = 0;
          traverse(length + 84, 22);
          pathSet[22] = 1;
        }
        break;
      }
      case 22: {
        if (pathSet[15]) {
          pathSet[15] = 0;
          traverse(length + 120, 15);
          pathSet[15] = 1;
        }
        if (pathSet[27]) {
          pathSet[27] = 0;
          traverse(length + 128, 27);
          pathSet[27] = 1;
        }
        if (pathSet[21]) {
          pathSet[21] = 0;
          traverse(length + 84, 21);
          pathSet[21] = 1;
        }
        if (pathSet[20]) {
          pathSet[20] = 0;
          traverse(length + 150, 20);
          pathSet[20] = 1;
        }
        break;
      }
      case 23: {
        if (pathSet[12]) {
          pathSet[12] = 0;
          traverse(length + 124, 12);
          pathSet[12] = 1;
        }
        if (pathSet[29]) {
          pathSet[29] = 0;
          traverse(length + 112, 29);
          pathSet[29] = 1;
        }
        if (pathSet[20]) {
          pathSet[20] = 0;
          traverse(length + 152, 20);
          pathSet[20] = 1;
        }
        if (pathSet[19]) {
          pathSet[19] = 0;
          traverse(length + 158, 19);
          pathSet[19] = 1;
        }
        break;
      }
      case 24: {
        if (pathSet[18]) {
          pathSet[18] = 0;
          traverse(length + 290, 18);
          pathSet[18] = 1;
        }
        if (pathSet[33]) {
          pathSet[33] = 0;
          traverse(length + 510, 33);
          pathSet[33] = 1;
        }
        if (pathSet[26]) {
          pathSet[26] = 0;
          traverse(length + 28, 26);
          pathSet[26] = 1;
        }
        break;
      }
      case 25: {
        if (pathSet[30]) {
          pathSet[30] = 0;
          traverse(length + 160, 30);
          pathSet[30] = 1;
        }
        if (pathSet[20]) {
          pathSet[20] = 0;
          traverse(length + 92, 20);
          pathSet[20] = 1;
        }
        if (pathSet[27]) {
          pathSet[27] = 0;
          traverse(length + 206, 27);
          pathSet[27] = 1;
        }
        if (pathSet[29]) {
          pathSet[29] = 0;
          traverse(length + 128, 29);
          pathSet[29] = 1;
        }
        break;
      }
      case 26: {
        if (pathSet[33]) {
          pathSet[33] = 0;
          traverse(length + 170, 33);
          pathSet[33] = 1;
        }
        if (pathSet[19]) {
          pathSet[19] = 0;
          traverse(length + 142, 19);
          pathSet[19] = 1;
        }
        if (pathSet[29]) {
          pathSet[29] = 0;
          traverse(length + 152, 29);
          pathSet[29] = 1;
        }
        if (pathSet[24]) {
          pathSet[24] = 0;
          traverse(length + 28, 24);
          pathSet[24] = 1;
        }
        break;
      }
      case 27: {
        if (pathSet[22]) {
          pathSet[22] = 0;
          traverse(length + 128, 22);
          pathSet[22] = 1;
        }
        if (pathSet[34]) {
          pathSet[34] = 0;
          traverse(length + 154, 34);
          pathSet[34] = 1;
        }
        if (pathSet[28]) {
          pathSet[28] = 0;
          traverse(length + 28, 28);
          pathSet[28] = 1;
        }
        if (pathSet[25]) {
          pathSet[25] = 0;
          traverse(length + 206, 25);
          pathSet[25] = 1;
        }
        break;
      }
      case 28: {
        if (pathSet[32]) {
          pathSet[32] = 0;
          traverse(length + 112, 32);
          pathSet[32] = 1;
        }
        if (pathSet[21]) {
          pathSet[21] = 0;
          traverse(length + 272, 21);
          pathSet[21] = 1;
        }
        if (pathSet[27]) {
          pathSet[27] = 0;
          traverse(length + 28, 27);
          pathSet[27] = 1;
        }
        break;
      }
      case 29: {
        if (pathSet[23]) {
          pathSet[23] = 0;
          traverse(length + 112, 23);
          pathSet[23] = 1;
        }
        if (pathSet[31]) {
          pathSet[31] = 0;
          traverse(length + 94, 31);
          pathSet[31] = 1;
        }
        if (pathSet[25]) {
          pathSet[25] = 0;
          traverse(length + 128, 25);
          pathSet[25] = 1;
        }
        if (pathSet[26]) {
          pathSet[26] = 0;
          traverse(length + 152, 26);
          pathSet[26] = 1;
        }
        break;
      }
      case 30: {
        if (pathSet[31]) {
          pathSet[31] = 0;
          traverse(length + 182, 31);
          pathSet[31] = 1;
        }
        if (pathSet[25]) {
          pathSet[25] = 0;
          traverse(length + 160, 25);
          pathSet[25] = 1;
        }
        if (pathSet[34]) {
          pathSet[34] = 0;
          traverse(length + 232, 34);
          pathSet[34] = 1;
        }
        break;
      }
      case 31: {
        if (pathSet[29]) {
          pathSet[29] = 0;
          traverse(length + 94, 29);
          pathSet[29] = 1;
        }
        if (pathSet[30]) {
          pathSet[30] = 0;
          traverse(length + 182, 30);
          pathSet[30] = 1;
        }
        if (pathSet[33]) {
          pathSet[33] = 0;
          traverse(length + 144, 33);
          pathSet[33] = 1;
        }
        break;
      }
      case 32: {
        if (pathSet[34]) {
          pathSet[34] = 0;
          traverse(length + 118, 34);
          pathSet[34] = 1;
        }
        if (pathSet[28]) {
          pathSet[28] = 0;
          traverse(length + 112, 28);
          pathSet[28] = 1;
        }
        if (length + 209 > bestEndPath) bestEndPath = length + 209;
        break;
      }
      case 33: {
        if (pathSet[24]) {
          pathSet[24] = 0;
          traverse(length + 510, 24);
          pathSet[24] = 1;
        }
        if (pathSet[26]) {
          pathSet[26] = 0;
          traverse(length + 170, 26);
          pathSet[26] = 1;
        }
        if (pathSet[31]) {
          pathSet[31] = 0;
          traverse(length + 144, 31);
          pathSet[31] = 1;
        }
        break;
      }
      case 34: {
        if (pathSet[27]) {
          pathSet[27] = 0;
          traverse(length + 154, 27);
          pathSet[27] = 1;
        }
        if (pathSet[32]) {
          pathSet[32] = 0;
          traverse(length + 118, 32);
          pathSet[32] = 1;
        }
        if (pathSet[30]) {
          pathSet[30] = 0;
          traverse(length + 232, 30);
          pathSet[30] = 1;
        }
        break;
      }
      case 35: {
        if (pathSet[32]) {
          pathSet[32] = 0;
          traverse(length + 209, 32);
          pathSet[32] = 1;
        }
        break;
      }
    }
  };
  pathSet[pos] = 0;
  traverse(length, pos);
  return bestEndPath;
};
traverse(0, 0);
