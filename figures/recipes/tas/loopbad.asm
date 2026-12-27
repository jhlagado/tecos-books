MODE      EQU   1

  ORG $0100

START:
  call PRINTA
  call PRINTB
  ret

PRINTA:
  ld b,3
.loop:
  push bc
%IF MODE
  ld e,'A' \ ld c,2 \ call 5
%ELSE
  ld e,'a' \ ld c,2 \ call 5
%ENDIF
  pop bc
  djnz .missing
  ret

PRINTB:
  ld b,2
.loop:
  push bc
  ld e,'!' \ ld c,2 \ call 5
  pop bc
  djnz .loop
  ret
